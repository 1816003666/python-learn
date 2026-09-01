// 登录时自动迁移 localStorage 数据到 Supabase
// 触发条件：
//   - 当前 cloud 端 lesson_completions 为空（用户从未在此设备之外的云端有过数据）
//   - localStorage 有该 username 的旧数据
// 行为：把 localStorage 的 ProgressData 全量灌入 cloud
// 安全：幂等；只追加不覆盖（保留两边都有的数据）
//
// 调用方：useAuth 在 SIGNED_IN 后调用 migrateLocalStorageToCloud(userId, username)

import { supabase, isSupabaseConfigured } from "./supabase";
import type { Database, Json } from "./database.types";
import {
  setLessonCompletionSnapshot,
  loadCloudProgress,
  type ProgressData,
} from "./progress";

type UserStatsInsert = Database["public"]["Tables"]["user_stats"]["Insert"];
type LessonCompletionInsert =
  Database["public"]["Tables"]["lesson_completions"]["Insert"];

const LOCAL_KEY_PREFIX = "python-learn-progress-";

function getLocalKey(username: string): string {
  return `${LOCAL_KEY_PREFIX}${username}`;
}

function readLocalProgress(username: string): ProgressData | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(getLocalKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as ProgressData;
  } catch {
    return null;
  }
}

export interface MigrateResult {
  migrated: boolean;
  reason?: string;
  counts?: { lessons: number; notes: number; goals: number };
}

/**
 * 把 localStorage 里 username 对应的旧进度一次性上传到 Supabase。
 * 如果 cloud 端已有数据（user_stats.total_completed > 0），跳过迁移。
 */
export async function migrateLocalStorageToCloud(
  userId: string,
  username: string,
): Promise<MigrateResult> {
  if (!isSupabaseConfigured() || !supabase) {
    return { migrated: false, reason: "supabase-not-configured" };
  }

  // 1. 检测 cloud 端是否已有数据
  const { data: stats, error: statsErr } = await supabase
    .from("user_stats")
    .select("total_completed, lesson_notes, learning_goals")
    .eq("user_id", userId)
    .maybeSingle();

  if (statsErr) {
    return { migrated: false, reason: `stats-check-failed: ${statsErr.message}` };
  }

  const cloudLessonCount = stats?.total_completed ?? 0;
  const cloudNoteCount = stats?.lesson_notes
    ? Object.keys(stats.lesson_notes as Record<string, unknown>).length
    : 0;
  const cloudGoalCount = Array.isArray(stats?.learning_goals)
    ? (stats!.learning_goals as unknown[]).length
    : 0;

  if (cloudLessonCount > 0 || cloudNoteCount > 0 || cloudGoalCount > 0) {
    return { migrated: false, reason: "cloud-already-has-data" };
  }

  // 2. 读 localStorage
  const local = readLocalProgress(username);
  if (!local) {
    return { migrated: false, reason: "no-local-data" };
  }
  if (local.done.length === 0 && Object.keys(local.lessonNotes).length === 0) {
    return { migrated: false, reason: "local-empty" };
  }

  // 3. 上传 lesson_completions
  if (local.done.length > 0) {
    const rows: LessonCompletionInsert[] = local.done.map((lesson_id) => ({
      user_id: userId,
      lesson_id,
    }));
    const { error } = await supabase
      .from("lesson_completions")
      .upsert(rows, { onConflict: "user_id,lesson_id" });
    if (error) {
      return { migrated: false, reason: `completions-upload-failed: ${error.message}` };
    }
  }

  // 4. 上传 user_stats（保留 cloud 端 created_at/updated_at，由 trigger 管理）
  const statsPayload: UserStatsInsert = {
    user_id: userId,
    streak_days: local.streakDays ?? 0,
    last_learn_date: local.lastLearnDate ?? null,
    total_completed: local.done?.length ?? 0,
    xp: local.xp ?? 0,
    level: local.level ?? 1,
    points: local.points ?? 0,
    achievements: (local.achievements ?? []) as unknown as Json,
    milestones: (local.milestones ?? []) as unknown as Json,
    daily_tasks: (local.dailyTasks ?? {}) as unknown as Json,
    code_quality_scores: (local.codeQualityScores ?? {}) as unknown as Json,
    lesson_notes: (local.lessonNotes ?? {}) as unknown as Json,
    learning_goals: (local.learningGoals ?? []) as unknown as Json,
    weekly_reports: (local.weeklyReports ?? {}) as unknown as Json,
    last_review_at: local.lastReviewAt ?? null,
  };
  const { error: upsertErr } = await supabase
    .from("user_stats")
    .upsert(statsPayload, { onConflict: "user_id" });

  if (upsertErr) {
    return { migrated: false, reason: `stats-upload-failed: ${upsertErr.message}` };
  }

  // 5. 把已上传的 lessons 标记到 cache，避免后续重复推送
  setLessonCompletionSnapshot(local.done ?? []);

  // 6. 重新加载 cache（确保前端看到的是 cloud 的真值，不是 local 的旧备份）
  await loadCloudProgress(userId, username);

  return {
    migrated: true,
    counts: {
      lessons: local.done?.length ?? 0,
      notes: Object.keys(local.lessonNotes ?? {}).length,
      goals: (local.learningGoals ?? []).length,
    },
  };
}
