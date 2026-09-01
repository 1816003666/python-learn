import type { Lesson } from "./types";

export const lesson14: Lesson = {
  id: "lesson-14",
  title: "元组与集合",
  summary: "不可变的列表和自动去重的集合。",
  stage: 2,
  difficulty: 2,
  prerequisites: ["lesson-6", "lesson-13"],
  estimatedTime: 18,
  keyPoints: [
    "元组用圆括号 () 创建，不可修改",
    "集合用花括号 {} 创建，自动去重",
    "集合运算：并集、交集、差集",
    "元组适合存储固定数据",
    "集合适合去重和成员判断",
  ],
  explanation: `## 元组和集合：特殊的容器 📦

除了列表和字典，Python 还有两种常用的数据结构：元组和集合。

## 1. 元组：不可修改的列表

元组一旦创建就不能修改，适合存储固定不变的数据：

\`\`\`python
# 创建元组
point = (3, 5)  # 坐标
rgb = (255, 128, 0)  # 颜色
date = (2024, 1, 15)  # 日期

# 访问元素
print(point[0])  # 3
print(rgb[1])    # 128

# 元组解包：一次取出所有值
x, y = point
print(f"x={x}, y={y}")  # x=3, y=5

# 元组不能修改（会报错）
# point[0] = 10  # ❌ 错误！
\`\`\`

## 2. 集合：自动去重的容器

集合会自动去除重复的元素：

\`\`\`python
# 创建集合
numbers = {1, 2, 3, 3, 4, 4, 5}
print(numbers)  # {1, 2, 3, 4, 5}（自动去重）

# 列表转集合（去重）
scores = [85, 92, 85, 78, 92, 88]
unique_scores = set(scores)
print(unique_scores)  # {85, 92, 78, 88}

# 添加元素
numbers.add(6)
print(numbers)

# 删除元素
numbers.remove(1)
print(numbers)
\`\`\`

## 3. 集合运算：数学中的集合

\`\`\`python
# 两个班级的学生
class_a = {"小明", "小红", "小李", "小王"}
class_b = {"小李", "小王", "小张", "小陈"}

# 并集：两个班的所有学生
all_students = class_a | class_b
print(all_students)

# 交集：两个班都有的学生
common = class_a & class_b
print(common)  # {'小李', '小王'}

# 差集：只在A班的学生
only_a = class_a - class_b
print(only_a)  # {'小明', '小红'}
\`\`\`

## 4. 什么时候用什么？

- **列表**：有序、可修改、允许重复 → 购物清单、成绩列表
- **元组**：有序、不可修改 → 坐标、RGB颜色、日期
- **集合**：无序、自动去重 → 标签、去重、成员判断
- **字典**：键值对 → 通讯录、配置信息

## 实战：兴趣爱好分析

\`\`\`python
# 两个人的兴趣爱好
alice_hobbies = {"读书", "游泳", "编程", "旅游"}
bob_hobbies = {"编程", "游戏", "游泳", "美食"}

# 共同爱好
common = alice_hobbies & bob_hobbies
print(f"共同爱好: {common}")

# 所有爱好
all_hobbies = alice_hobbies | bob_hobbies
print(f"所有爱好: {all_hobbies}")

# Alice独有的爱好
alice_only = alice_hobbies - bob_hobbies
print(f"Alice独有: {alice_only}")
\`\`\`

试试修改右边的代码，分析你和朋友的共同爱好！`,
  starterCode: `# 兴趣爱好分析
my_hobbies = {"读书", "编程", "音乐", "运动"}
friend_hobbies = {"编程", "游戏", "运动", "美食"}

print("我的爱好:", my_hobbies)
print("朋友的爱好:", friend_hobbies)

# 共同爱好
common = my_hobbies & friend_hobbies
print(f"\\n共同爱好: {common}")

# 所有爱好
all_hobbies = my_hobbies | friend_hobbies
print(f"所有爱好: {all_hobbies}")

# 元组示例
birthday = (2000, 1, 1)
year, month, day = birthday
print(f"\\n生日: {year}年{month}月{day}日")

# 列表去重
numbers = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4]
unique = list(set(numbers))
print(f"\\n去重后: {unique}")`,
  exercises: [
    "修改爱好列表，换成你和朋友的真实爱好",
    "用集合去掉列表 [1,1,2,2,3,3,4,4,5,5] 中的重复元素",
    "创建一个元组存储你的出生日期，并用解包取出年月日",
    "找出两个班级学生的交集和并集",
  ],
};
