import type { Lesson } from "./types";

export const lesson13: Lesson = {
  id: "lesson-13",
  title: "字典",
  summary: "用键值对存储数据，就像一本通讯录。",
  stage: 2,
  difficulty: 2,
  prerequisites: ["lesson-6"],
  estimatedTime: 25,
  keyPoints: [
    "字典用花括号 {} 创建",
    "键值对用冒号 : 分隔",
    "通过键访问值 dict[key]",
    "添加、修改、删除键值对",
    "遍历字典 items()",
  ],
  explanation: `## 字典：你的数据通讯录 📖

列表用数字索引存数据，字典则用"键"来存数据。就像通讯录，用名字（键）找电话（值）。

## 1. 创建字典

\`\`\`python
# 通讯录
contact = {
    "小明": "13812345678",
    "小红": "13987654321",
    "小李": "13698765432"
}

# 学生信息
student = {
    "name": "小明",
    "age": 16,
    "grade": "高一",
    "scores": [85, 92, 78]
}
\`\`\`

## 2. 访问字典的值

\`\`\`python
contact = {"小明": "13812345678", "小红": "13987654321"}

# 通过键访问值
print(contact["小明"])  # 13812345678

# 如果键不存在会报错，可以用 get() 避免
print(contact.get("小王"))        # None
print(contact.get("小王", "未知"))  # 未知（默认值）
\`\`\`

## 3. 添加、修改、删除

\`\`\`python
contact = {"小明": "13812345678"}

# 添加新联系人
contact["小王"] = "13511111111"

# 修改电话号码
contact["小明"] = "13800000000"

# 删除联系人
del contact["小王"]

print(contact)
\`\`\`

## 4. 遍历字典

\`\`\`python
scores = {"语文": 85, "数学": 92, "英语": 78}

# 遍历所有键
for subject in scores:
    print(subject)

# 遍历所有值
for score in scores.values():
    print(score)

# 遍历键值对
for subject, score in scores.items():
    print(f"{subject}: {score}分")
\`\`\`

## 5. 字典的常用方法

\`\`\`python
student = {"name": "小明", "age": 16, "grade": "高一"}

print(student.keys())    # 所有键
print(student.values())  # 所有值
print(student.items())   # 所有键值对

# 检查键是否存在
if "name" in student:
    print("有名字")
\`\`\`

## 实战：记账小程序

\`\`\`python
# 记录每天的支出
expenses = {
    "早餐": 15,
    "午餐": 25,
    "交通": 10,
    "零食": 8
}

# 计算总支出
total = sum(expenses.values())
print(f"今天总支出: {total}元")

# 打印明细
print("\\n=== 支出明细 ===")
for item, cost in expenses.items():
    print(f"{item}: {cost}元")

# 找出最贵的支出
max_item = max(expenses, key=expenses.get)
print(f"\\n最贵的支出: {max_item} ({expenses[max_item]}元)")
\`\`\`

试试修改右边的代码，记录你自己的日常支出！`,
  starterCode: `# 记账小程序
expenses = {
    "早餐": 15,
    "午餐": 25,
    "交通": 10,
    "零食": 8
}

print("=== 今日账单 ===")
for item, cost in expenses.items():
    print(f"{item}: {cost}元")

total = sum(expenses.values())
print(f"\\n总支出: {total}元")

# 找出最贵的支出
max_item = max(expenses, key=expenses.get)
print(f"最贵的是: {max_item}")

# 添加新的支出
expenses["晚餐"] = 30
print(f"\\n加上晚餐后: {sum(expenses.values())}元")`,
  exercises: [
    "修改支出项目和金额，记录你自己的日常开销",
    "添加一个'娱乐'支出，然后计算新的总支出",
    "找出最便宜的支出项目",
    "创建一个学生信息字典，包含姓名、年龄、成绩，并计算平均分",
  ],
};
