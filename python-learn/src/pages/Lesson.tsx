import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { getLesson, getNextId, metas } from "../lessons";
import { Sidebar } from "../components/layout/Sidebar";
import { CodeEditor } from "../components/editor/CodeEditor";
import { RunButton } from "../components/editor/RunButton";
import { Console } from "../components/editor/Console";
import { Button } from "../components/ui/Button";
import { AchievementManager } from "../components/ui/AchievementToast";
import { NoteEditor } from "../components/ui/NoteEditor";
import { usePyodide, type RunResult } from "../pyodide/usePyodide";
import {
  markDone,
  isDone,
  checkAchievements,
  updateStreak,
  addXP,
  checkMilestones,
  type Achievement,
  type Milestone,
} from "../lib/progress";

type RunStatus = "idle" | "running" | "done" | "error";

export function Lesson() {
  const { id = "" } = useParams();
  const lesson = getLesson(id);
  const { status: pyStatus, run } = usePyodide();

  const [code, setCode] = useState(lesson?.starterCode ?? "");
  const [runStatus, setRunStatus] = useState<RunStatus>("idle");
  const [result, setResult] = useState<RunResult | null>(null);
  const [done, setDone] = useState(false);
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([]);
  const [newMilestones, setNewMilestones] = useState<Milestone[]>([]);
  const [leveledUp, setLeveledUp] = useState(false);
  const [newLevel, setNewLevel] = useState(0);

  useEffect(() => {
    if (lesson) {
      setCode(lesson.starterCode);
      setResult(null);
      setRunStatus("idle");
      setDone(isDone(lesson.id));
    }
  }, [lesson]);

  if (!lesson) {
    return (
      <div className="container empty-state">
        <p>没有找到这节课。</p>
        <Link to="/learn">
          <Button>回到课程列表</Button>
        </Link>
      </div>
    );
  }

  const handleRun = async () => {
    setRunStatus("running");
    const res = await run(code);
    setResult(res);
    setRunStatus(res.error ? "error" : "done");
    if (!res.error) {
      markDone(lesson.id);
      setDone(true);

      // 添加经验值（代码运行成功 +10 XP）
      const { leveledUp: levelUp, newLevel: level } = addXP(10);
      if (levelUp) {
        setLeveledUp(true);
        setNewLevel(level);
        setTimeout(() => setLeveledUp(false), 3000);
      }

      // 更新连续学习天数
      updateStreak();

      // 检查新成就
      const achievements = checkAchievements();
      if (achievements.length > 0) {
        setNewAchievements(achievements);
      }

      // 检查新里程碑
      const milestones = checkMilestones();
      if (milestones.length > 0) {
        setNewMilestones(milestones);
      }
    }
  };

  const handleMarkDone = async () => {
    markDone(lesson.id);
    setDone(true);

    // 添加经验值（完成课程 +100 XP）
    const { leveledUp: levelUp, newLevel: level } = addXP(100);
    if (levelUp) {
      setLeveledUp(true);
      setNewLevel(level);
      setTimeout(() => setLeveledUp(false), 3000);
    }

    // 更新连续学习天数
    updateStreak();

    // 检查新成就
    const achievements = checkAchievements();
    if (achievements.length > 0) {
      setNewAchievements(achievements);
    }

    // 检查新里程碑
    const milestones = checkMilestones();
    if (milestones.length > 0) {
      setNewMilestones(milestones);
    }
  };

  const nextId = getNextId(lesson.id);

  return (
    <div className="learn-layout container">
      <Sidebar lessons={metas} currentId={lesson.id} />

      <main className="lesson">
        <header className="lesson__head">
          <div className="lesson__head-row">
            <div>
              <h1 className="lesson__title">{lesson.title}</h1>
              <p className="lesson__summary">{lesson.summary}</p>
            </div>
            <div className="lesson__badges">
              {done && <span className="lesson__badge">✓ 已学会</span>}
              <span className="lesson__badge lesson__badge--time">
                ⏱️ {lesson.estimatedTime}分钟
              </span>
              <span className="lesson__badge lesson__badge--difficulty">
                {"⭐".repeat(lesson.difficulty)}
              </span>
            </div>
          </div>
        </header>

        <div className="lesson__body">
          <section className="lesson__explain">
            <ReactMarkdown>{lesson.explanation}</ReactMarkdown>

            {/* 关键知识点卡片 */}
            <div className="key-points-card">
              <h3>📝 关键知识点</h3>
              <ul>
                {lesson.keyPoints.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="exercises">
              <h3>💪 课后小练习</h3>
              <ul>
                {lesson.exercises.map((ex, i) => (
                  <li key={i}>{ex}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="lesson__play">
            <div className="play__bar">
              <span className="play__label">编辑器</span>
              {pyStatus === "loading" && (
                <span className="play__loading">
                  <span className="play__loading-spinner" />
                  正在加载 Python 环境（首次加载需要几秒钟）…
                </span>
              )}
              {pyStatus === "error" && (
                <span className="play__loading play__loading--err">
                  ⚠️ Python 环境加载失败，请检查网络后刷新
                </span>
              )}
              {pyStatus === "ready" && (
                <span className="play__ready">
                  ✓ Python 环境已就绪
                </span>
              )}
            </div>

            <CodeEditor value={code} onChange={setCode} />

            <div className="play__actions">
              <RunButton
                onRun={handleRun}
                running={runStatus === "running"}
                disabled={pyStatus !== "ready"}
              />
              {!done && (
                <Button variant="ghost" onClick={handleMarkDone}>
                  标记为已学会
                </Button>
              )}
            </div>

            <Console result={result} status={runStatus} />

            {/* 学习笔记 */}
            <NoteEditor lessonId={lesson.id} lessonTitle={lesson.title} />

            {/* 运行成功的庆祝效果 */}
            {runStatus === "done" && !result?.error && (
              <div className="success-celebration">
                🎉 太棒了！代码运行成功！
              </div>
            )}

            {/* 升级动画 */}
            {leveledUp && (
              <div className="level-up-notification">
                <div className="level-up-notification__content">
                  <div className="level-up-notification__icon">🎊</div>
                  <div className="level-up-notification__title">恭喜升级！</div>
                  <div className="level-up-notification__level">达到等级 {newLevel}</div>
                </div>
              </div>
            )}

            {/* 里程碑通知 */}
            {newMilestones.length > 0 && (
              <div className="milestone-notifications">
                {newMilestones.map((milestone) => (
                  <div key={milestone.id} className="milestone-notification">
                    <div className="milestone-notification__icon">{milestone.icon}</div>
                    <div className="milestone-notification__content">
                      <div className="milestone-notification__title">达成里程碑！</div>
                      <div className="milestone-notification__name">{milestone.name}</div>
                      <div className="milestone-notification__description">
                        {milestone.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="lesson__nav">
              <Link to="/learn" className="lesson__nav-link">
                ← 课程列表
              </Link>
              {nextId && (
                <Link to={`/learn/${nextId}`} className="lesson__nav-link">
                  下一课 →
                </Link>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* 成就通知 */}
      <AchievementManager
        achievements={newAchievements}
        onClear={() => setNewAchievements([])}
      />
    </div>
  );
}
