import type { Lesson } from "./types";

export const lesson08: Lesson = {
  id: "lesson-8",
  title: "while 循环",
  summary: "只要条件成立就一直做，适合“不知道要做几次”的重复。",
  stage: 1,
  difficulty: 2,
  prerequisites: ["lesson-5", "lesson-7"],
  estimatedTime: 20,
  keyPoints: [
    "while 条件循环",
    "避免无限循环",
    "更新循环条件",
    "break 跳出循环",
  ],
  explanation: `## while：当……的时候就一直做

\`while\` 后面跟一个条件，**条件为 True 时反复执行**，一旦变成 False 就停下来：

\`\`\`python
count = 1
while count <= 3:
    print("第" + str(count) + "次")
    count = count + 1
\`\`\`

⚠️ **一定记得在循环里改变条件相关的变量**（这里是 \`count + 1\`），否则条件永远是 True，程序会停不下来（死循环）。

## for 和 while 的区别

- \`for\`：已知要循环几次（比如遍历列表、数到 10）
- \`while\`：只知道"做到某个条件不满足为止"

## 一个实用的 while 例子

\`\`\`python
total = 0
while total < 100:
    total = total + 10
    print("当前累计：" + str(total))
\`\`\`

## 主动跳出：break

\`break\` 可以提前结束循环：

\`\`\`python
n = 0
while True:
    n = n + 1
    if n == 5:
        break
    print(n)
\`\`\`

> \`while True\` 是"无限循环"的写法，必须配合 \`break\` 才能停下来。`,
  starterCode: `money = 0
while money < 50:
    money = money + 10
    print(f"存了 {money} 元")
print("存够 50 元啦，可以去买喜欢的东西 🎉")`,
  exercises: [
    "用 while 从 1 数到 5。",
    "用 while 计算 2 的倍数，直到超过 30 为止。",
    "写一个 while True 循环，用 break 在打印到 3 时停下来。",
  ],
};
