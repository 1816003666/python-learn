import type { Lesson } from "./types";

export const lesson09: Lesson = {
  id: "lesson-9",
  title: "函数 def",
  summary: "把一段代码打包成“工具”，随时调用，避免重复。",
  stage: 1,
  difficulty: 3,
  prerequisites: ["lesson-1", "lesson-7"],
  estimatedTime: 25,
  keyPoints: [
    "def 定义函数",
    "参数传递数据",
    "return 返回结果",
    "函数可以重复使用",
  ],
  explanation: `## 为什么需要函数

当同一段逻辑要反复用时，把它**打包成一个函数**，以后只要叫它的名字就能执行，不用复制粘贴。

## 定义和调用

用 \`def\` 定义函数，括号里放**参数**（输入），用 \`return\` 把结果送回来：

\`\`\`python
def greet(name):
    return "你好，" + name + "！"

print(greet("甘雨"))
print(greet("小明"))
\`\`\`

## 参数和返回值

- **参数**：函数接收的输入，比如上面的 \`name\`
- **return**：把计算得到的结果交还给你

\`\`\`python
def add(a, b):
    return a + b

print(add(3, 5))   # 8
\`\`\`

## 没有参数也可以

\`\`\`python
def say_hi():
    print("嗨，很高兴见到你！")

say_hi()
\`\`\`

## 小练习思路

函数就像一个“小工厂”：你投进料（参数），它产出成品（return）。把常用的计算逻辑写成函数，代码会又短又清晰。`,
  starterCode: `def square(n):
    return n * n

def is_even(n):
    return n % 2 == 0

print("3 的平方是", square(3))
print("7 是偶数吗？", is_even(7))
print("8 是偶数吗？", is_even(8))`,
  exercises: [
    "写一个函数 max2(a, b)，返回两个数里较大的那个。",
    "写一个函数 greet(name)，返回一句问候语。",
    "写一个函数 factorial(n) 计算 n 的阶乘（提示：用循环累乘）。",
  ],
};
