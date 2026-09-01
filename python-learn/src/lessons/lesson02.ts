import type { Lesson } from "./types";

export const lesson02: Lesson = {
  id: "lesson-2",
  title: "变量与赋值",
  summary: "用变量给数据起名字，电脑就能帮你记住它。",
  stage: 1,
  difficulty: 1,
  prerequisites: ["lesson-1"],
  estimatedTime: 12,
  keyPoints: [
    "变量用于存储数据",
    "变量名要有意义",
    "使用等号 = 赋值",
    "变量可以重复赋值",
  ],
  explanation: `## 什么是变量？

**变量**就像一个带标签的盒子，你把数据放进去，以后用标签（名字）就能随时拿出来。

\`\`\`python
name = "小明"
age = 8
print(name)
print(age)
\`\`\`

这一行 \`name = "小明"\` 的意思是：创建一个叫 \`name\` 的盒子，把文字"小明"放进去。等号 \`=\` 在这里是**"赋值"**（装进去），不是数学里的"相等"。

## 变量可以改

同一个盒子可以换内容：

\`\`\`python
score = 60
print(score)
score = 95      # 换新的值
print(score)
\`\`\`

## 用变量拼内容

把变量放进 \`print\` 里，可以和其它文字组合：

\`\`\`python
fruit = "苹果"
print("我最喜欢的水果是" + fruit)
\`\`\`

> 注意：文字和文字才能用 \`+\` 连起来。想连数字要先变成文字（用 \`str()\`）。

## 起名字的小规则

- 用字母、数字、下划线，比如 \`my_score\`、\`age1\`
- 不能以数字开头（\`1age\` 不行）
- 区分大小写：\`Age\` 和 \`age\` 是两个不同的盒子`,
  starterCode: `name = "甘雨"
age = 3000
print("我叫" + name)
print("我今年" + str(age) + "岁")`,
  exercises: [
    "创建一个变量 city，存上你所在的城市，然后打印出来。",
    "创建一个变量 price = 10，再打印一句“价格是 10 元”（提示：用 str(price)）。",
    "把 age 改成别的数，再运行一次，观察输出变化。",
  ],
};
