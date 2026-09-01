import type { Lesson } from "./types";

export const lesson06: Lesson = {
  id: "lesson-6",
  title: "列表 list",
  summary: "用一个列表装下一组相关的数据，随时取用。",
  stage: 1,
  difficulty: 2,
  prerequisites: ["lesson-1", "lesson-2", "lesson-5"],
  estimatedTime: 18,
  keyPoints: [
    "列表用方括号 [] 创建",
    "索引从 0 开始",
    "append() 添加元素",
    "len() 获取长度",
  ],
  explanation: `## 列表是什么

**列表（list）** 就像一个有序的收纳盒，可以把很多数据排成一列存起来，用方括号 \`[]\` 表示：

\`\`\`python
fruits = ["苹果", "香蕉", "橙子"]
print(fruits)
\`\`\`

## 按编号取东西

列表里的每个位置都有一个**编号（索引）**，从 \`0\` 开始：

\`\`\`python
print(fruits[0])   # 苹果
print(fruits[2])   # 橙子
\`\`\`

> 第一个是 0 号，不是 1 号！这是新手最容易踩的坑。

## 常用操作

\`\`\`python
fruits.append("西瓜")   # 在末尾加一个
print(len(fruits))      # 有几个元素
print("香蕉" in fruits) # 有没有香蕉？True
\`\`\`

## 改和删

\`\`\`python
fruits[1] = "葡萄"      # 把第 2 个换成葡萄
del fruits[0]          # 删掉第 1 个
\`\`\`

## 遍历列表（配合循环，下节课细讲）

\`\`\`python
for f in fruits:
    print("我喜欢吃" + f)
\`\`\``,
  starterCode: `pets = ["猫", "狗", "兔子"]
print("我家有这些宠物：")
print(pets)
print("第一个是：" + pets[0])
pets.append("仓鼠")
print("现在一共" + str(len(pets)) + "只")`,
  exercises: [
    "创建一个列表 scores = [88, 92, 75]，打印它的长度。",
    "用 pets[1] 打印出列表里的第二个宠物。",
    "用 append 往列表里再加一个你喜欢的东西。",
  ],
};
