import type { Lesson } from "./types";

export const lesson12: Lesson = {
  id: "lesson-12",
  title: "列表进阶",
  summary: "列表的高级技巧：切片、排序和列表推导式。",
  stage: 2,
  difficulty: 2,
  prerequisites: ["lesson-6"],
  estimatedTime: 22,
  keyPoints: [
    "列表切片 [start:end]",
    "sort() 排序",
    "reverse() 反转",
    "列表推导式 [x for x in list]",
    "常用函数：max(), min(), sum()",
  ],
  explanation: `## 列表的高级玩法 🎯

列表不只是存数据那么简单，它还有很多强大的功能！

## 1. 列表切片

和字符串一样，列表也可以切片：

\`\`\`python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

print(numbers[0:3])   # [1, 2, 3]
print(numbers[3:])    # [4, 5, 6, 7, 8, 9, 10]
print(numbers[:5])    # [1, 2, 3, 4, 5]
print(numbers[-3:])   # [8, 9, 10]（最后3个）
print(numbers[::2])   # [1, 3, 5, 7, 9]（每隔2个取一个）
\`\`\`

## 2. 排序和反转

\`\`\`python
scores = [85, 92, 78, 95, 88]

# 排序（从小到大）
scores.sort()
print(scores)  # [78, 85, 88, 92, 95]

# 排序（从大到小）
scores.sort(reverse=True)
print(scores)  # [95, 92, 88, 85, 78]

# 反转列表
scores.reverse()
print(scores)
\`\`\`

## 3. 列表推导式：一行代码生成列表

列表推导式是 Python 的超能力，可以用一行代码创建列表：

\`\`\`python
# 生成 1-10 的平方数
squares = [x**2 for x in range(1, 11)]
print(squares)  # [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

# 筛选出偶数
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens = [x for x in numbers if x % 2 == 0]
print(evens)  # [2, 4, 6, 8, 10]

# 把所有名字变成大写
names = ["alice", "bob", "charlie"]
upper_names = [name.upper() for name in names]
print(upper_names)  # ['ALICE', 'BOB', 'CHARLIE']
\`\`\`

## 4. 常用统计函数

\`\`\`python
scores = [85, 92, 78, 95, 88]

print(max(scores))  # 95（最高分）
print(min(scores))  # 78（最低分）
print(sum(scores))  # 438（总分）
print(len(scores))  # 5（科目数）
print(sum(scores) / len(scores))  # 87.6（平均分）
\`\`\`

## 实战：成绩分析器

\`\`\`python
scores = [85, 92, 78, 95, 88, 76, 90]

# 统计信息
print(f"最高分: {max(scores)}")
print(f"最低分: {min(scores)}")
print(f"平均分: {sum(scores) / len(scores):.1f}")

# 筛选出优秀成绩（>= 90）
excellent = [s for s in scores if s >= 90]
print(f"优秀成绩: {excellent}")

# 排序后的成绩
sorted_scores = sorted(scores, reverse=True)
print(f"成绩排名: {sorted_scores}")
\`\`\`

试试修改右边的代码，分析你自己的成绩单！`,
  starterCode: `# 成绩分析器
scores = [85, 92, 78, 95, 88, 76, 90]

print("=== 成绩分析 ===")
print(f"总分: {sum(scores)}")
print(f"平均分: {sum(scores) / len(scores):.1f}")
print(f"最高分: {max(scores)}")
print(f"最低分: {min(scores)}")

# 筛选优秀成绩
excellent = [s for s in scores if s >= 90]
print(f"\\n优秀成绩: {excellent}")

# 生成平方数列表
squares = [x**2 for x in range(1, 6)]
print(f"\\n1-5的平方: {squares}")`,
  exercises: [
    "修改成绩列表，换成你自己的成绩",
    "用列表推导式生成 1-20 的所有偶数",
    "筛选出成绩列表中所有及格（>= 60）的分数",
    "用切片取出成绩列表的前3名（先排序）",
  ],
};
