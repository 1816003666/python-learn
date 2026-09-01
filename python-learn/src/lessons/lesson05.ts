import type { Lesson } from "./types";

export const lesson05: Lesson = {
  id: "lesson-5",
  title: "布尔值与条件判断",
  summary: "让程序会“思考”：用 if / else 根据不同情况做不同事。",
  stage: 1,
  difficulty: 2,
  prerequisites: ["lesson-1", "lesson-2", "lesson-3"],
  estimatedTime: 18,
  keyPoints: [
    "if 条件判断",
    "比较运算符 == != > <",
    "else 分支",
    "缩进很重要",
  ],
  explanation: `## 真与假（布尔值）

电脑里有一种特殊的值，只有两种：**True（真）** 和 **False（假）**。它们叫**布尔值**。

比较两个东西会得到布尔值：

\`\`\`python
print(3 > 2)    # True
print(3 == 2)   # False（注意相等是双等号 ==）
\`\`\`

> 一个等号 \`=\` 是"赋值"，两个等号 \`==\` 才是"相等判断"。

## if：如果……就……

\`if\` 后面跟一个条件，条件为 True 时才执行缩进里的代码：

\`\`\`python
age = 20
if age >= 18:
    print("你已经成年啦")
\`\`\`

**缩进很重要**：\`if\` 下面要执行的代码前面要空 4 个空格，Python 靠缩进来分组。

## else：否则……

\`\`\`python
score = 85
if score >= 60:
    print("及格！")
else:
    print("再加把劲～")
\`\`\`

## elif：否则如果……

多个分支时用 \`elif\`：

\`\`\`python
score = 95
if score >= 90:
    print("优秀")
elif score >= 60:
    print("及格")
else:
    print("不及格")
\`\`\``,
  starterCode: `temperature = 30
if temperature >= 28:
    print("好热，开空调 🌬️")
elif temperature >= 18:
    print("天气刚刚好 😊")
else:
    print("有点冷，加件衣服 🧥")`,
  exercises: [
    "把 temperature 改成不同的值，观察会打印哪一句。",
    "写一个判断：变量 num 是偶数就打印“偶数”，否则打印“奇数”。",
    "用 elif 给考试成绩分三档：>=90 优秀、>=60 及格、否则不及格。",
  ],
};
