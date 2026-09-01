// 学习进度管理
// 模式：
//   - 游客：仅 localStorage（老行为）
//   - 登录：in-memory cache + 异步推送 supabase + localStorage 备份
// 同步 API：保持调用方零改动
//
// 切换模式由 useAuth 负责：loadCloudProgress() / enterLocalMode()

import { supabase, isSupabaseConfigured } from "./supabase";
import type { Database, Json } from "./database.types";

type UserStatsRow = Database["public"]["Tables"]["user_stats"]["Row"];
type UserStatsInsert = Database["public"]["Tables"]["user_stats"]["Insert"];
type LessonCompletionInsert =
  Database["public"]["Tables"]["lesson_completions"]["Insert"];

// ============================================================
// 数据 shape（与原 localStorage 形态对齐）
// ============================================================
export interface ProgressData {
  done: string[];
  streakDays: number;
  lastLearnDate: string | null;
  achievements: string[];
  xp: number;
  level: number;
  milestones: string[];
  points: number;
  dailyTasks: Record<string, string[]>; // 简化：只存任务 id
  codeQualityScores: Record<string, CodeQualityScore>;
  lessonNotes: Record<string, string>;
  learningGoals: LearningGoal[];
  weeklyReports: Record<string, unknown>;
  lastReviewAt: string | null;
}

export interface CodeQualityScore {
  score: number;
  suggestions: string[];
  timestamp: number;
}

export interface LearningGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  type: "daily" | "weekly" | "custom";
  createdAt: number;
}

export interface DailyTask {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
  completed: boolean;
  condition: (data: TaskData) => boolean;
}

export interface TaskData {
  lessonsCompletedToday: number;
  codeRunsToday: number;
  notesWrittenToday: number;
  streakDays: number;
}

// ============================================================
// 内部状态
// ============================================================
type Mode = "local" | "cloud";

let mode: Mode = "local";
let cache: ProgressData | null = null;
let currentUserId: string | null = null;
let currentUsername: string | null = null; // 游客模式或备份 key
let cloudReady = false; // 区分"还没从云端拉" vs "已拉过，空数据"

// ============================================================
// 默认值
// ============================================================
function emptyProgress(): ProgressData {
  return {
    done: [],
    streakDays: 0,
    lastLearnDate: null,
    achievements: [],
    xp: 0,
    level: 1,
    milestones: [],
    points: 0,
    dailyTasks: {},
    codeQualityScores: {},
    lessonNotes: {},
    learningGoals: [],
    weeklyReports: {},
    lastReviewAt: null,
  };
}

// ============================================================
// localStorage 备份 key
// ============================================================
function getBackupKey(): string {
  if (currentUsername) return `python-learn-progress-${currentUsername}`;
  return "python-learn-progress-guest";
}

function loadLocalBackup(): ProgressData {
  if (typeof localStorage === "undefined") return emptyProgress();
  try {
    const raw = localStorage.getItem(getBackupKey());
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    return { ...emptyProgress(), ...parsed };
  } catch {
    return emptyProgress();
  }
}

function saveLocalBackup(): void {
  if (typeof localStorage === "undefined" || !cache) return;
  try {
    localStorage.setItem(getBackupKey(), JSON.stringify(cache));
  } catch (err) {
    console.warn("[progress] localStorage 备份失败：", err);
  }
}

// ============================================================
// 模式切换
// ============================================================
export async function loadCloudProgress(
  userId: string,
  username: string,
): Promise<void> {
  currentUserId = userId;
  currentUsername = username;
  mode = "cloud";
  cloudReady = false;

  // 先用 localStorage 备份打底（保证界面立即有数据可显示）
  cache = loadLocalBackup();

  if (!isSupabaseConfigured() || !supabase) {
    // 没配 supabase，回退到 local
    mode = "local";
    return;
  }

  // 并行拉：lesson_completions + user_stats
  const [statsRes, completionsRes] = await Promise.all([
    supabase
      .from("user_stats")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle<UserStatsRow>(),
    supabase
      .from("lesson_completions")
      .select("lesson_id")
      .eq("user_id", userId),
  ]);

  if (statsRes.error) {
    console.warn("[progress] 拉 user_stats 失败：", statsRes.error.message);
  }
  if (completionsRes.error) {
    console.warn("[progress] 拉 lesson_completions 失败：", completionsRes.error.message);
  }

  const stats = statsRes.data;
  const completions = completionsRes.data ?? [];

  cache = {
    done: completions.map((r) => r.lesson_id as string),
    streakDays: stats?.streak_days ?? cache.streakDays ?? 0,
    lastLearnDate: stats?.last_learn_date ?? null,
    achievements: (stats?.achievements as unknown as string[]) ?? cache.achievements ?? [],
    xp: stats?.xp ?? cache.xp ?? 0,
    level: stats?.level ?? cache.level ?? 1,
    milestones: (stats?.milestones as unknown as string[]) ?? cache.milestones ?? [],
    points: stats?.points ?? cache.points ?? 0,
    dailyTasks:
      (stats?.daily_tasks as unknown as Record<string, string[]>) ??
      cache.dailyTasks ??
      {},
    codeQualityScores:
      (stats?.code_quality_scores as unknown as Record<string, CodeQualityScore>) ??
      cache.codeQualityScores ??
      {},
    lessonNotes:
      (stats?.lesson_notes as unknown as Record<string, string>) ??
      cache.lessonNotes ??
      {},
    learningGoals:
      (stats?.learning_goals as unknown as LearningGoal[]) ?? cache.learningGoals ?? [],
    weeklyReports:
      (stats?.weekly_reports as unknown as Record<string, unknown>) ??
      cache.weeklyReports ??
      {},
    lastReviewAt: stats?.last_review_at ?? null,
  };

  cloudReady = true;
  saveLocalBackup();
}

export function enterLocalMode(): void {
  mode = "local";
  currentUserId = null;
  cloudReady = false;
  cache = loadLocalBackup();
}

export function setCurrentUsername(username: string): void {
  // 游客模式下，写入正确的 key（让多用户切换能保留数据）
  if (mode === "local") {
    currentUsername = username;
    cache = loadLocalBackup();
  }
}

export function isCloudMode(): boolean {
  return mode === "cloud" && cloudReady;
}

export function getCurrentUsername(): string | null {
  return currentUsername;
}

export function isCloudReady(): boolean {
  return cloudReady;
}

// ============================================================
// 内部：mutate cache & 触发同步
// ============================================================
function mutate(fn: (data: ProgressData) => void): void {
  if (!cache) cache = loadLocalBackup();
  fn(cache);
  saveLocalBackup();
  if (mode === "cloud") {
    void syncStatsToCloud();
  }
}

let syncTimer: ReturnType<typeof setTimeout> | null = null;
let lastCompletions: Set<string> = new Set();

function syncStatsToCloud(): void {
  if (!supabase || !currentUserId || !cache) return;

  // 合并推送：lesson_completions（diff）+ user_stats（全量）
  if (syncTimer) clearTimeout(syncTimer);

  syncTimer = setTimeout(async () => {
    if (!supabase || !currentUserId || !cache) return;

    const uid = currentUserId;

    // 1) lesson_completions diff
    const currentSet = new Set(cache.done);
    const newOnes = [...currentSet].filter((id) => !lastCompletions.has(id));
    if (newOnes.length > 0) {
      const rows: LessonCompletionInsert[] = newOnes.map((lesson_id) => ({
        user_id: uid,
        lesson_id,
      }));
      const { error } = await supabase
        .from("lesson_completions")
        .upsert(rows, { onConflict: "user_id,lesson_id" });
      if (error) {
        console.warn("[progress] 上传 lesson_completions 失败：", error.message);
      }
      newOnes.forEach((id) => lastCompletions.add(id));
    }

    // 2) user_stats 全量
    const payload: UserStatsInsert = {
      user_id: uid,
      streak_days: cache.streakDays,
      last_learn_date: cache.lastLearnDate,
      total_completed: cache.done.length,
      xp: cache.xp,
      level: cache.level,
      points: cache.points,
      achievements: cache.achievements as unknown as Json,
      milestones: cache.milestones as unknown as Json,
      daily_tasks: cache.dailyTasks as unknown as Json,
      code_quality_scores: cache.codeQualityScores as unknown as Json,
      lesson_notes: cache.lessonNotes as unknown as Json,
      learning_goals: cache.learningGoals as unknown as Json,
      weekly_reports: cache.weeklyReports as unknown as Json,
      last_review_at: cache.lastReviewAt,
    };

    const { error: statsErr } = await supabase
      .from("user_stats")
      .upsert(payload, { onConflict: "user_id" });
    if (statsErr) {
      console.warn("[progress] 上传 user_stats 失败：", statsErr.message);
    }
  }, 400); // 节流：400ms 内多次 mutate 合并一次
}

export function setLessonCompletionSnapshot(lessonIds: string[]): void {
  // 迁移用：把外部已知完成集合灌入 cache 和 lastCompletions，避免重复推送
  if (!cache) cache = loadLocalBackup();
  cache.done = [...new Set([...cache.done, ...lessonIds])];
  lastCompletions = new Set(cache.done);
  saveLocalBackup();
}

// ============================================================
// 基础进度
// ============================================================
export function getProgress(): string[] {
  if (!cache) cache = loadLocalBackup();
  return cache.done;
}

export function isDone(id: string): boolean {
  return getProgress().includes(id);
}

export function markDone(id: string): void {
  mutate((d) => {
    if (!d.done.includes(id)) d.done.push(id);
  });
}

// ============================================================
// 连续学习
// ============================================================
export function getStreakDays(): number {
  if (!cache) cache = loadLocalBackup();
  return cache.streakDays;
}

export function getLastLearnDate(): string | null {
  if (!cache) cache = loadLocalBackup();
  return cache.lastLearnDate;
}

export function updateStreak(): void {
  const today = new Date().toDateString();
  mutate((d) => {
    if (d.lastLearnDate === today) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();
    if (d.lastLearnDate === yesterdayStr) d.streakDays += 1;
    else d.streakDays = 1;
    d.lastLearnDate = today;
  });
}

// ============================================================
// 成就
// ============================================================
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (progress: string[], streak: number) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-lesson",
    name: "初学者",
    description: "完成第 1 节课",
    icon: "🎉",
    condition: (progress) => progress.length >= 1,
  },
  {
    id: "streak-3",
    name: "坚持者",
    description: "连续学习 3 天",
    icon: "🔥",
    condition: (_, streak) => streak >= 3,
  },
  {
    id: "stage-1",
    name: "进阶者",
    description: "完成第一阶段（1-10 课）",
    icon: "🚀",
    condition: (progress) =>
      [
        "lesson-1",
        "lesson-2",
        "lesson-3",
        "lesson-4",
        "lesson-5",
        "lesson-6",
        "lesson-7",
        "lesson-8",
        "lesson-9",
        "lesson-10",
      ].every((id) => progress.includes(id)),
  },
  {
    id: "stage-2",
    name: "熟练者",
    description: "完成第二阶段（11-18 课）",
    icon: "💪",
    condition: (progress) =>
      [
        "lesson-11",
        "lesson-12",
        "lesson-13",
        "lesson-14",
        "lesson-15",
        "lesson-16",
        "lesson-17",
        "lesson-18",
      ].every((id) => progress.includes(id)),
  },
  {
    id: "all-done",
    name: "大师",
    description: "完成全部 25 节课",
    icon: "👑",
    condition: (progress) => progress.length >= 25,
  },
  {
    id: "project-game",
    name: "游戏开发者",
    description: "完成猜数字游戏项目",
    icon: "🎮",
    condition: (progress) => progress.includes("lesson-18"),
  },
  {
    id: "project-tracker",
    name: "理财小助手",
    description: "完成记账小程序项目",
    icon: "💰",
    condition: (progress) => progress.includes("lesson-22"),
  },
  {
    id: "project-analyzer",
    name: "数据分析师",
    description: "完成文本分析器项目",
    icon: "📊",
    condition: (progress) => progress.includes("lesson-23"),
  },
];

export function getAchievements(): string[] {
  if (!cache) cache = loadLocalBackup();
  return cache.achievements;
}

export function checkAchievements(): Achievement[] {
  const progress = getProgress();
  const streak = getStreakDays();
  const unlocked = getAchievements();

  const newOnes = ACHIEVEMENTS.filter(
    (a) => !unlocked.includes(a.id) && a.condition(progress, streak),
  );

  if (newOnes.length > 0) {
    mutate((d) => {
      d.achievements = [...d.achievements, ...newOnes.map((a) => a.id)];
    });
  }
  return newOnes;
}

// ============================================================
// 等级 / 经验
// ============================================================
export function getXP(): number {
  if (!cache) cache = loadLocalBackup();
  return cache.xp;
}

export function getLevel(): number {
  return Math.floor(Math.sqrt(getXP() / 100)) + 1;
}

export function getXPForNextLevel(): number {
  return (getLevel() + 1) ** 2 * 100;
}

export function getXPProgress(): { current: number; required: number; percentage: number } {
  const xp = getXP();
  const level = getLevel();
  const currentLevelXP = (level - 1) ** 2 * 100;
  const nextLevelXP = level ** 2 * 100;
  const current = xp - currentLevelXP;
  const required = nextLevelXP - currentLevelXP;
  return { current, required, percentage: (current / required) * 100 };
}

export function addXP(amount: number): { leveledUp: boolean; newLevel: number } {
  const oldLevel = getLevel();
  mutate((d) => {
    d.xp += amount;
    d.level = Math.floor(Math.sqrt(d.xp / 100)) + 1;
  });
  const newLevel = getLevel();
  return { leveledUp: newLevel > oldLevel, newLevel };
}

// ============================================================
// 里程碑
// ============================================================
export interface Milestone {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (progress: string[], streak: number, xp: number) => boolean;
}

export const MILESTONES: Milestone[] = [
  { id: "lessons-5", name: "学习新手", description: "完成 5 节课", icon: "🌱", condition: (p) => p.length >= 5 },
  { id: "lessons-10", name: "学习者", description: "完成 10 节课", icon: "🌿", condition: (p) => p.length >= 10 },
  { id: "lessons-15", name: "进阶者", description: "完成 15 节课", icon: "🌳", condition: (p) => p.length >= 15 },
  { id: "lessons-20", name: "熟练者", description: "完成 20 节课", icon: "🎯", condition: (p) => p.length >= 20 },
  { id: "lessons-25", name: "大师", description: "完成全部 25 节课", icon: "🏆", condition: (p) => p.length >= 25 },
  { id: "streak-7", name: "一周坚持", description: "连续学习 7 天", icon: "🔥", condition: (_, s) => s >= 7 },
  { id: "streak-30", name: "月度坚持", description: "连续学习 30 天", icon: "💪", condition: (_, s) => s >= 30 },
  {
    id: "stage-1-complete",
    name: "初级毕业",
    description: "完成第一阶段",
    icon: "🚀",
    condition: (p) =>
      [
        "lesson-1",
        "lesson-2",
        "lesson-3",
        "lesson-4",
        "lesson-5",
        "lesson-6",
        "lesson-7",
        "lesson-8",
        "lesson-9",
        "lesson-10",
      ].every((id) => p.includes(id)),
  },
  {
    id: "stage-2-complete",
    name: "中级毕业",
    description: "完成第二阶段",
    icon: "⭐",
    condition: (p) =>
      [
        "lesson-11",
        "lesson-12",
        "lesson-13",
        "lesson-14",
        "lesson-15",
        "lesson-16",
        "lesson-17",
        "lesson-18",
      ].every((id) => p.includes(id)),
  },
  {
    id: "stage-3-complete",
    name: "高级毕业",
    description: "完成第三阶段",
    icon: "👑",
    condition: (p) =>
      [
        "lesson-19",
        "lesson-20",
        "lesson-21",
        "lesson-22",
        "lesson-23",
        "lesson-24",
        "lesson-25",
      ].every((id) => p.includes(id)),
  },
  { id: "level-5", name: "Python 学徒", description: "达到等级 5", icon: "📚", condition: (_, __, xp) => Math.floor(Math.sqrt(xp / 100)) + 1 >= 5 },
  { id: "level-10", name: "Python 熟练者", description: "达到等级 10", icon: "🎓", condition: (_, __, xp) => Math.floor(Math.sqrt(xp / 100)) + 1 >= 10 },
  { id: "level-15", name: "Python 大师", description: "达到等级 15", icon: "🏅", condition: (_, __, xp) => Math.floor(Math.sqrt(xp / 100)) + 1 >= 15 },
  { id: "level-20", name: "Python 专家", description: "达到等级 20", icon: "💎", condition: (_, __, xp) => Math.floor(Math.sqrt(xp / 100)) + 1 >= 20 },
];

export function getMilestones(): string[] {
  if (!cache) cache = loadLocalBackup();
  return cache.milestones;
}

export function checkMilestones(): Milestone[] {
  const progress = getProgress();
  const streak = getStreakDays();
  const xp = getXP();
  const unlocked = getMilestones();

  const newOnes = MILESTONES.filter(
    (m) => !unlocked.includes(m.id) && m.condition(progress, streak, xp),
  );

  if (newOnes.length > 0) {
    mutate((d) => {
      d.milestones = [...d.milestones, ...newOnes.map((m) => m.id)];
    });
  }
  return newOnes;
}

// ============================================================
// 积分
// ============================================================
export function getPoints(): number {
  if (!cache) cache = loadLocalBackup();
  return cache.points;
}

export function addPoints(amount: number): void {
  mutate((d) => {
    d.points += amount;
  });
}

// ============================================================
// 每日任务
// ============================================================
export const DAILY_TASKS: Omit<DailyTask, "completed">[] = [
  {
    id: "complete-1-lesson",
    name: "完成 1 节课",
    description: "完成任意一节课",
    icon: "📖",
    points: 50,
    condition: (data) => data.lessonsCompletedToday >= 1,
  },
  {
    id: "run-code-5",
    name: "运行代码 5 次",
    description: "在编辑器中运行代码 5 次",
    icon: "▶️",
    points: 30,
    condition: (data) => data.codeRunsToday >= 5,
  },
  {
    id: "write-note",
    name: "写学习笔记",
    description: "为任意一节课写一篇学习笔记",
    icon: "📝",
    points: 40,
    condition: (data) => data.notesWrittenToday >= 1,
  },
  {
    id: "maintain-streak",
    name: "保持连续学习",
    description: "今天至少学习一次",
    icon: "🔥",
    points: 20,
    condition: (data) => data.streakDays >= 1,
  },
];

export function getDailyTasks(): DailyTask[] {
  if (!cache) cache = loadLocalBackup();
  const today = new Date().toDateString();
  const todayIds = cache.dailyTasks[today] ?? [];
  return DAILY_TASKS.map((task) => ({
    ...task,
    completed: todayIds.includes(task.id),
  }));
}

export function completeDailyTask(taskId: string): number {
  const today = new Date().toDateString();
  const task = DAILY_TASKS.find((t) => t.id === taskId);
  if (!task) return 0;

  let awarded = 0;
  mutate((d) => {
    const todayIds = d.dailyTasks[today] ?? [];
    if (todayIds.includes(taskId)) return;
    d.dailyTasks[today] = [...todayIds, taskId];
    d.points += task.points;
    awarded = task.points;
  });
  return awarded;
}

// ============================================================
// 代码质量评分
// ============================================================
export function evaluateCodeQuality(
  code: string,
  output: string,
  error: string,
): CodeQualityScore {
  let score = 3;
  const suggestions: string[] = [];

  const lines = code.split("\n").filter((l) => l.trim().length > 0);
  if (lines.length > 20) {
    suggestions.push("代码较长，可以考虑拆分成多个函数");
  } else if (lines.length < 5) {
    score += 1;
  }

  if (code.includes("#")) {
    score += 1;
  } else {
    suggestions.push("添加注释可以让代码更易懂");
  }

  if (error) {
    score = Math.max(1, score - 2);
    suggestions.push("代码运行出错，检查语法和逻辑");
  }

  if (output && !error) score += 1;

  score = Math.max(1, Math.min(5, score));
  return { score, suggestions, timestamp: Date.now() };
}

export function saveCodeQualityScore(lessonId: string, score: CodeQualityScore): void {
  mutate((d) => {
    d.codeQualityScores[lessonId] = score;
  });
}

export function getCodeQualityScore(lessonId: string): CodeQualityScore | null {
  if (!cache) cache = loadLocalBackup();
  return cache.codeQualityScores[lessonId] ?? null;
}

// ============================================================
// 学习笔记
// ============================================================
export function saveNote(lessonId: string, note: string): void {
  mutate((d) => {
    d.lessonNotes[lessonId] = note;
  });
}

export function getNote(lessonId: string): string {
  if (!cache) cache = loadLocalBackup();
  return cache.lessonNotes[lessonId] ?? "";
}

// ============================================================
// 学习目标
// ============================================================
export function addLearningGoal(
  goal: Omit<LearningGoal, "id" | "createdAt">,
): LearningGoal {
  const newGoal: LearningGoal = {
    ...goal,
    id: `goal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
  };
  mutate((d) => {
    d.learningGoals.push(newGoal);
  });
  return newGoal;
}

export function getLearningGoals(): LearningGoal[] {
  if (!cache) cache = loadLocalBackup();
  return cache.learningGoals;
}

export function updateLearningGoalProgress(goalId: string, progress: number): void {
  mutate((d) => {
    const g = d.learningGoals.find((x) => x.id === goalId);
    if (g) g.current = progress;
  });
}

// ============================================================
// 复习提醒
// ============================================================
export function getLastReviewAt(): string | null {
  if (!cache) cache = loadLocalBackup();
  return cache.lastReviewAt;
}

export function setLastReviewAt(iso: string): void {
  mutate((d) => {
    d.lastReviewAt = iso;
  });
}

// ============================================================
// 推荐
// ============================================================
export interface Recommendation {
  lessonId: string;
  reason: string;
  priority: number;
}

export function getRecommendations(): Recommendation[] {
  const progress = getProgress();
  const recommendations: Recommendation[] = [];
  const allLessons = Array.from({ length: 25 }, (_, i) => `lesson-${i + 1}`);
  const incomplete = allLessons.filter((id) => !progress.includes(id));

  if (progress.length === 0) {
    recommendations.push({
      lessonId: "lesson-1",
      reason: "从第一课开始，循序渐进地学习 Python 基础",
      priority: 1,
    });
  } else if (incomplete[0]) {
    if (progress.length < 10) {
      recommendations.push({
        lessonId: incomplete[0],
        reason: "继续完成第一阶段的基础课程",
        priority: 1,
      });
    } else if (progress.length < 18) {
      recommendations.push({
        lessonId: incomplete[0],
        reason: "继续完成第二阶段的进阶课程",
        priority: 1,
      });
    } else {
      recommendations.push({
        lessonId: incomplete[0],
        reason: "继续完成第三阶段的实用课程",
        priority: 1,
      });
    }
  }

  const streak = getStreakDays();
  if (streak >= 3 && !progress.includes("lesson-18")) {
    recommendations.push({
      lessonId: "lesson-18",
      reason: "你已经连续学习 3 天了，尝试挑战一下实战项目吧！",
      priority: 2,
    });
  }

  const ach = getAchievements();
  if (!ach.includes("project-game") && !progress.includes("lesson-18")) {
    recommendations.push({
      lessonId: "lesson-18",
      reason: '完成猜数字游戏项目，解锁"游戏开发者"成就',
      priority: 2,
    });
  }
  if (!ach.includes("project-tracker") && !progress.includes("lesson-22")) {
    recommendations.push({
      lessonId: "lesson-22",
      reason: '完成记账小程序项目，解锁"理财小助手"成就',
      priority: 2,
    });
  }

  return recommendations.sort((a, b) => a.priority - b.priority);
}

// ============================================================
// 阶段性报告（占位 —— 老版是函数定义在外部组件里的，这里保留 getter）
// ============================================================
export function getWeeklyReport(weekKey: string): unknown {
  if (!cache) cache = loadLocalBackup();
  return cache.weeklyReports[weekKey];
}

export function setWeeklyReport(weekKey: string, report: unknown): void {
  mutate((d) => {
    d.weeklyReports[weekKey] = report;
  });
}

// ============================================================
// 显式触发一次同步（迁移 / 测试用）
// ============================================================
export async function flushProgress(): Promise<void> {
  if (mode !== "cloud" || !supabase || !currentUserId || !cache) return;
  // 把节流 timer 立即触发
  if (syncTimer) {
    clearTimeout(syncTimer);
    syncTimer = null;
  }
  await new Promise<void>((resolve) => {
    // 直接同步：复用 syncStatsToCloud 的逻辑但不等节流
    const send = async () => {
      if (!supabase || !currentUserId || !cache) return resolve();
      const uid = currentUserId;
      const currentSet = new Set(cache.done);
      const newOnes = [...currentSet].filter((id) => !lastCompletions.has(id));
      if (newOnes.length > 0) {
        const rows: LessonCompletionInsert[] = newOnes.map((lesson_id) => ({
          user_id: uid,
          lesson_id,
        }));
        await supabase
          .from("lesson_completions")
          .upsert(rows, { onConflict: "user_id,lesson_id" });
        newOnes.forEach((id) => lastCompletions.add(id));
      }
      const payload: UserStatsInsert = {
        user_id: uid,
        streak_days: cache.streakDays,
        last_learn_date: cache.lastLearnDate,
        total_completed: cache.done.length,
        xp: cache.xp,
        level: cache.level,
        points: cache.points,
        achievements: cache.achievements as unknown as Json,
        milestones: cache.milestones as unknown as Json,
        daily_tasks: cache.dailyTasks as unknown as Json,
        code_quality_scores: cache.codeQualityScores as unknown as Json,
        lesson_notes: cache.lessonNotes as unknown as Json,
        learning_goals: cache.learningGoals as unknown as Json,
        weekly_reports: cache.weeklyReports as unknown as Json,
        last_review_at: cache.lastReviewAt,
      };
      await supabase.from("user_stats").upsert(payload, { onConflict: "user_id" });
      resolve();
    };
    void send();
  });
}
