import type { Lesson } from "./types";

export const lesson21: Lesson = {
  id: "lesson-21",
  title: "数据结构综合",
  summary: "组合使用列表、字典、元组，解决复杂问题。",
  stage: 3,
  difficulty: 3,
  prerequisites: ["lesson-12", "lesson-13", "lesson-14"],
  estimatedTime: 28,
  keyPoints: [
    "列表嵌套字典",
    "字典嵌套列表",
    "复杂数据结构",
    "数据遍历和处理",
    "实际应用场景",
  ],
  explanation: `## 数据结构综合：组合拳 👊

真实世界的数据往往是复杂的，需要组合使用多种数据结构。

## 1. 列表嵌套字典：学生名单

\`\`\`python
students = [
    {"name": "小明", "age": 16, "scores": [85, 92, 78]},
    {"name": "小红", "age": 17, "scores": [90, 88, 95]},
    {"name": "小李", "age": 16, "scores": [78, 85, 82]}
]

# 访问小明的年龄
print(students[0]["age"])  # 16

# 访问小红的第一个成绩
print(students[1]["scores"][0])  # 90

# 遍历所有学生
for student in students:
    avg = sum(student["scores"]) / len(student["scores"])
    print(f"{student['name']}: 平均分 {avg:.1f}")
\`\`\`

## 2. 字典嵌套列表：课程表

\`\`\`python
schedule = {
    "周一": ["数学", "语文", "英语"],
    "周二": ["物理", "化学", "体育"],
    "周三": ["生物", "历史", "地理"]
}

# 访问周一的第一节课
print(schedule["周一"][0])  # 数学

# 打印所有课程
for day, courses in schedule.items():
    print(f"{day}: {', '.join(courses)}")
\`\`\`

## 3. 字典嵌套字典：通讯录

\`\`\`python
contacts = {
    "小明": {
        "phone": "13812345678",
        "email": "xiaoming@example.com",
        "address": "北京市"
    },
    "小红": {
        "phone": "13987654321",
        "email": "xiaohong@example.com",
        "address": "上海市"
    }
}

# 访问小明的电话
print(contacts["小明"]["phone"])

# 遍历通讯录
for name, info in contacts.items():
    print(f"\\n{name}:")
    for key, value in info.items():
        print(f"  {key}: {value}")
\`\`\`

## 4. 实战：图书管理系统

\`\`\`python
library = [
    {
        "title": "Python编程",
        "author": "张三",
        "year": 2023,
        "tags": ["编程", "技术"],
        "available": True
    },
    {
        "title": "数据科学",
        "author": "李四",
        "year": 2022,
        "tags": ["数据", "分析"],
        "available": False
    }
]

# 添加新书
def add_book(title, author, year, tags):
    book = {
        "title": title,
        "author": author,
        "year": year,
        "tags": tags,
        "available": True
    }
    library.append(book)

# 查找可借的书
def find_available():
    return [book for book in library if book["available"]]

# 按标签查找
def find_by_tag(tag):
    return [book for book in library if tag in book["tags"]]

# 使用
print("可借的书:")
for book in find_available():
    print(f"  《{book['title']}》- {book['author']}")

print("\\n编程类书籍:")
for book in find_by_tag("编程"):
    print(f"  《{book['title']}》")
\`\`\`

## 5. 数据转换技巧

\`\`\`python
# 列表推导式处理嵌套数据
students = [
    {"name": "小明", "scores": [85, 92, 78]},
    {"name": "小红", "scores": [90, 88, 95]}
]

# 提取所有学生的名字
names = [s["name"] for s in students]
print(names)

# 提取所有成绩（扁平化）
all_scores = [score for s in students for score in s["scores"]]
print(all_scores)

# 计算每个学生的平均分
averages = {
    s["name"]: sum(s["scores"]) / len(s["scores"])
    for s in students
}
print(averages)
\`\`\`

## 实战：购物车系统

\`\`\`python
cart = []

# 添加商品
def add_item(name, price, quantity=1):
    item = {
        "name": name,
        "price": price,
        "quantity": quantity,
        "total": price * quantity
    }
    cart.append(item)

# 计算总价
def get_total():
    return sum(item["total"] for item in cart)

# 打印账单
def print_bill():
    print("=== 购物清单 ===")
    for item in cart:
        print(f"{item['name']}: ¥{item['price']} × {item['quantity']} = ¥{item['total']}")
    print(f"\\n总计: ¥{get_total()}")

# 使用
add_item("苹果", 5, 3)
add_item("牛奶", 12, 2)
add_item("面包", 8, 1)
print_bill()
\`\`\`

试试修改右边的代码，创建你自己的购物车！`,
  starterCode: `# 购物车系统
cart = []

def add_item(name, price, quantity=1):
    item = {
        "name": name,
        "price": price,
        "quantity": quantity,
        "total": price * quantity
    }
    cart.append(item)

def print_bill():
    print("=== 购物清单 ===")
    for item in cart:
        print(f"{item['name']}: ¥{item['price']} × {item['quantity']} = ¥{item['total']}")
    total = sum(item["total"] for item in cart)
    print(f"\\n总计: ¥{total}")

# 添加商品
add_item("苹果", 5, 3)
add_item("牛奶", 12, 2)
add_item("面包", 8, 1)

print_bill()

# 学生成绩管理
students = [
    {"name": "小明", "scores": [85, 92, 78]},
    {"name": "小红", "scores": [90, 88, 95]}
]

print("\\n=== 学生平均分 ===")
for student in students:
    avg = sum(student["scores"]) / len(student["scores"])
    print(f"{student['name']}: {avg:.1f}")`,
  exercises: [
    "完善购物车，添加删除商品和修改数量的功能",
    "创建一个班级管理系统，包含学生信息和成绩",
    "用嵌套数据结构表示一个星期的课程表",
    "统计购物车中最贵的商品和总商品数",
  ],
};
