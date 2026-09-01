import type { Lesson } from "./types";

export const lesson07: Lesson = {
  id: "lesson-7",
  title: "for 循环",
  summary: "让同一段代码自动重复执行，把列表里的东西一个个处理。",
  stage: 1,
  difficulty: 2,
  prerequisites: ["lesson-5", "lesson-6"],
  estimatedTime: 20,
  keyPoints: [
    "for 循环遍历列表",
    "range() 生成数字序列",
    "循环体要缩进",
    "可以对每个元素操作",
  ],
  explanation: `## 循环让电脑重复干活

如果想对列表里每个元素都做同样的事，一个个写太累。**for 循环**能自动遍历：

\`\`\`python
for fruit in ["苹果", "香蕉", "橙子"]:
    print("我喜欢吃" + fruit)
\`\`\`

读起来就是：对于列表里的**每一个** fruit，都执行一次缩进里的代码。

## 用 range 数数

\`range(n)\` 会生成从 0 到 n-1 的数字序列，常用来控制循环次数：

\`\`\`python
for i in range(5):
    print(i)        # 打印 0 1 2 3 4
\`\`\`

\`range(1, 6)\` 则是从 1 到 5：

\`\`\`python
for i in range(1, 6):
    print(i * 10)   # 10 20 30 40 50
\`\`\`

## 把循环和列表结合

\`\`\`python
scores = [88, 92, 75]
total = 0
for s in scores:
    total = total + s
print("总分：" + str(total))
\`\`\`

> 这种"累加"模式非常常见：先准备一个 0，每次循环把新数加进去。

## 遍历时拿到编号

\`enumerate\` 能同时拿到编号和内容：

\`\`\`python
for i, fruit in enumerate(["苹果", "香蕉"]):
    print(str(i) + "号：" + fruit)
\`\`\``,
  starterCode: `print("倒计时：")
for i in range(5, 0, -1):
    print(i)
print("发射 🚀")

print("\n乘法表：")
for i in range(1, 6):
    print(f"5 × {i} = {5 * i}")`,
  exercises: [
    "用 for 循环打印 1 到 10。",
    "计算 1 加到 100 的和（提示：累加模式）。",
    "遍历一个你喜欢的列表，把每个元素都打印出来。",
  ],
};
