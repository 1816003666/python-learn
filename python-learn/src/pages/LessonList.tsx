import { useState } from "react";
import { Link } from "react-router-dom";
import { metas, getStageName } from "../lessons";
import { ProgressDot } from "../components/ui/ProgressDot";
import { Button } from "../components/ui/Button";
import LevelPanel from "../components/ui/LevelPanel";
import MilestoneWall from "../components/ui/MilestoneWall";
import { ReviewReminderPanel } from "../components/ui/ReviewReminderPanel";
import { GoalPanel } from "../components/ui/GoalPanel";
import { WeeklyReportPanel } from "../components/ui/WeeklyReportPanel";
import { getProgress, getStreakDays } from "../lib/progress";

export function LessonList() {
  const [done] = useState<Set<string>>(new Set(getProgress()));
  const [streak] = useState(getStreakDays());

  const next = metas.find((m) => !done.has(m.id)) ?? metas[0];

  // 按阶段分组
  const stages = [1, 2, 3].map((stageNum) => ({
    num: stageNum,
    name: getStageName(stageNum),
    lessons: metas.filter((m) => m.stage === stageNum),
    doneCount: metas.filter((m) => m.stage === stageNum && done.has(m.id)).length,
  }));

  const totalProgress = Math.round((done.size / metas.length) * 100);

  return (
    <div className="container list-page">
      <header className="list-page__head">
        <div className="list-page__header-row">
          <div>
            <h1>课程总览</h1>
            <p>
              一共 {metas.length} 节课，已学完 {done.size} 节（{totalProgress}%）
              {streak > 0 && (
                <>
                  {" · "}
                  <span className="streak-badge">🔥 连续学习 {streak} 天</span>
                </>
              )}
            </p>
          </div>
          <Link to={`/learn/${next.id}`}>
            <Button size="lg">继续学习 →</Button>
          </Link>
        </div>

        {/* 总体进度条 */}
        <div className="progress-bar">
          <div className="progress-bar__fill" style={{ width: `${totalProgress}%` }} />
        </div>
      </header>

      {/* 等级面板 */}
      <LevelPanel />

      {/* 里程碑墙 */}
      <MilestoneWall />

      {/* 复习提醒 */}
      <ReviewReminderPanel />

      {/* 学习目标 */}
      <GoalPanel />

      {/* 每周学习报告 */}
      <WeeklyReportPanel />

      {/* 按阶段显示课程 */}
      {stages.map((stage) => (
        <section key={stage.num} className="stage-section">
          <div className="stage-section__header">
            <h2 className="stage-section__title">
              第{["一", "二", "三"][stage.num - 1]}阶段：{stage.name}
            </h2>
            <span className="stage-section__progress">
              {stage.doneCount}/{stage.lessons.length} 已完成
            </span>
          </div>

          <ul className="lesson-grid">
            {stage.lessons.map((m) => {
              const state = done.has(m.id) ? "done" : "todo";
              const globalIndex = metas.findIndex((meta) => meta.id === m.id);
              return (
                <li key={m.id}>
                  <Link to={`/learn/${m.id}`} className="lesson-card">
                    <div className="lesson-card__top">
                      <span className="lesson-card__no">
                        {String(globalIndex + 1).padStart(2, "0")}
                      </span>
                      <ProgressDot state={state} />
                    </div>
                    <h3 className="lesson-card__title">{m.title}</h3>
                    <p className="lesson-card__summary">{m.summary}</p>
                    <div className="lesson-card__meta">
                      <span className="lesson-card__time">⏱️ {m.estimatedTime}分钟</span>
                      <span className="lesson-card__difficulty">
                        {"⭐".repeat(m.difficulty)}
                      </span>
                    </div>
                    <span className="lesson-card__go">
                      {state === "done" ? "复习这节课" : "开始学习"} →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
