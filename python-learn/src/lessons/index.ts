import type { Lesson, LessonMeta } from "./types";
export type { Lesson, LessonMeta } from "./types";
import { lesson01 } from "./lesson01";
import { lesson02 } from "./lesson02";
import { lesson03 } from "./lesson03";
import { lesson04 } from "./lesson04";
import { lesson05 } from "./lesson05";
import { lesson06 } from "./lesson06";
import { lesson07 } from "./lesson07";
import { lesson08 } from "./lesson08";
import { lesson09 } from "./lesson09";
import { lesson10 } from "./lesson10";
import { lesson11 } from "./lesson11";
import { lesson12 } from "./lesson12";
import { lesson13 } from "./lesson13";
import { lesson14 } from "./lesson14";
import { lesson15 } from "./lesson15";
import { lesson16 } from "./lesson16";
import { lesson17 } from "./lesson17";
import { lesson18 } from "./lesson18";
import { lesson19 } from "./lesson19";
import { lesson20 } from "./lesson20";
import { lesson21 } from "./lesson21";
import { lesson22 } from "./lesson22";
import { lesson23 } from "./lesson23";
import { lesson24 } from "./lesson24";
import { lesson25 } from "./lesson25";

export const lessons: Lesson[] = [
  lesson01,
  lesson02,
  lesson03,
  lesson04,
  lesson05,
  lesson06,
  lesson07,
  lesson08,
  lesson09,
  lesson10,
  lesson11,
  lesson12,
  lesson13,
  lesson14,
  lesson15,
  lesson16,
  lesson17,
  lesson18,
  lesson19,
  lesson20,
  lesson21,
  lesson22,
  lesson23,
  lesson24,
  lesson25,
];

export const metas: LessonMeta[] = lessons.map(
  ({ id, title, summary, stage, difficulty, estimatedTime }) => ({
    id,
    title,
    summary,
    stage,
    difficulty,
    estimatedTime,
  })
);

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

export function getNextId(id: string): string | null {
  const i = lessons.findIndex((l) => l.id === id);
  return i >= 0 && i < lessons.length - 1 ? lessons[i + 1].id : null;
}

export function getLessonsByStage(stage: number): LessonMeta[] {
  return metas.filter((m) => m.stage === stage);
}

export function getStageName(stage: number): string {
  switch (stage) {
    case 1:
      return "基础入门";
    case 2:
      return "进阶提升";
    case 3:
      return "实用技能";
    default:
      return "未知阶段";
  }
}
