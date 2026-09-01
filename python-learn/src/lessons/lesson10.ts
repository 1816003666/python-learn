import type { Lesson } from "./types";

export const lesson10: Lesson = {
  id: "lesson-10",
  title: "综合小项目：迷你计算器",
  summary: "把前面学到的变量、运算、函数串起来，做一个能用的小工具。",
  stage: 1,
  difficulty: 3,
  prerequisites: ["lesson-1", "lesson-9"],
  estimatedTime: 30,
  keyPoints: [
    "综合运用变量、运算、函数",
    "if/elif 多分支",
    "处理特殊情况",
    "函数设计思路",
  ],
  explanation: `## 动手做一个迷你计算器 🧮

这一节我们把前面学的**函数、运算、条件判断**组合起来，做一个能加减乘除的小计算器。

思路：
1. 写一个 \`calc(a, op, b)\` 函数，根据运算符 \`op\` 返回不同结果
2. 用 \`if / elif\` 判断是加、减、乘还是除
3. 调用它，打印结果

\`\`\`python
def calc(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        return a / b
    else:
        return "不认识的运算符"

print(calc(10, "+", 5))   # 15
print(calc(10, "/", 4))   # 2.5
\`\`\`

## 更进一步（选做）

- 加上“不能除以 0”的判断：当 \`op == "/"\` 且 \`b == 0\` 时返回提示
- 用 \`while\` 让用户连续计算，直到输入 \`quit\` 才退出
- 把欢迎语和每次结果用 f-string 打印得更漂亮

你已经学完了全部 10 节课！🎉 接下来可以去「自由练习」里随便写、随便试，把 Python 变成你自己的小工具。`,
  starterCode: `def calc(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            return "不能除以 0 哦"
        return a / b
    else:
        return "不认识的运算符"

print("5 + 3 =", calc(5, "+", 3))
print("10 / 2 =", calc(10, "/", 2))
print("10 / 0 =", calc(10, "/", 0))`,
  exercises: [
    "给计算器加一个“求余数 %”的功能。",
    "用 while 循环做一个可以连续计算的计算器，输入 quit 退出。",
    "自由发挥：用今天学的知识做一个你自己的生活小工具（比如记账、换算单位）。",
  ],
};
