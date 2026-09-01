import { Link } from "react-router-dom";
import type { LessonMeta } from "../../lessons";
import { ProgressDot } from "../ui/ProgressDot";
import { getProgress } from "../../lib/progress";

export function Sidebar({
  lessons,
  currentId,
}: {
  lessons: LessonMeta[];
  currentId?: string;
}) {
  const done = new Set(getProgress());
  const doneCount = lessons.filter((l) => done.has(l.id)).length;

  return (
    <aside className="sidebar" aria-label="课程目录">
      <div className="sidebar__head">
        <span className="sidebar__title">课程目录</span>
        <span className="sidebar__count">
          {doneCount}/{lessons.length}
        </span>
      </div>
      <nav className="sidebar__list">
        {lessons.map((lesson, i) => {
          const state = lesson.id === currentId
            ? "current"
            : done.has(lesson.id)
              ? "done"
              : "todo";
          return (
            <Link
              key={lesson.id}
              to={`/learn/${lesson.id}`}
              className={`lesson-link ${state === "current" ? "is-current" : ""}`}
            >
              <ProgressDot state={state} />
              <span className="lesson-link__no">{String(i + 1).padStart(2, "0")}</span>
              <span className="lesson-link__title">{lesson.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
