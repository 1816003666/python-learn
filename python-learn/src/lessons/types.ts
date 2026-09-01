export interface Lesson {
  id: string; // 例如 "lesson-1"
  title: string;
  summary: string; // 一句话简介
  stage: 1 | 2 | 3; // 所属阶段
  difficulty: 1 | 2 | 3; // 难度等级
  prerequisites: string[]; // 先修课程 ID
  explanation: string; // markdown 讲解
  starterCode: string; // 预填代码
  exercises: string[]; // 课后小练习（提示）
  keyPoints: string[]; // 关键知识点
  estimatedTime: number; // 预计学习时间（分钟）
}

export type LessonMeta = Pick<
  Lesson,
  "id" | "title" | "summary" | "stage" | "difficulty" | "estimatedTime"
>;
