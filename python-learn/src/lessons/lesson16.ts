import type { Lesson } from "./types";

export const lesson16: Lesson = {
  id: "lesson-16",
  title: "循环进阶",
  summary: "break、continue 和嵌套循环，让循环更强大。",
  stage: 2,
  difficulty: 3,
  prerequisites: ["lesson-7", "lesson-8"],
  estimatedTime: 25,
  keyPoints: [
    "break 跳出循环",
    "continue 跳过本次循环",
    "嵌套循环",
    "else 子句",
    "循环优化技巧",
  ],
  explanation: `## 循环的高级玩法 🔄

掌握了基础循环，现在让我们学习循环的高级技巧！

## 1. break：立即跳出循环

\`\`\`python
# 找到第一个偶数就停止
numbers = [1, 3, 5, 8, 9, 10, 12]
for num in numbers:
    if num % 2 == 0:
        print(f"找到偶数: {num}")
        break  # 找到后立即跳出循环
\`\`\`

## 2. continue：跳过本次循环

\`\`\`python
# 打印所有奇数（跳过偶数）
for num in range(1, 11):
    if num % 2 == 0:
        continue  # 跳过偶数
    print(num)  # 1 3 5 7 9
\`\`\`

## 3. 嵌套循环：循环里面还有循环

\`\`\`python
# 打印乘法表
for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i}×{j}={i*j}", end="  ")
    print()  # 换行

# 输出：
# 1×1=1  1×2=2  1×3=3
# 2×1=2  2×2=4  2×3=6
# 3×1=3  3×2=6  3×3=9
\`\`\`

## 4. while 循环的 break 和 continue

\`\`\`python
# 猜数字游戏
import random

secret = random.randint(1, 100)
attempts = 0

while True:
    guess = int(input("猜一个数字(1-100): "))
    attempts += 1
    
    if guess == secret:
        print(f"恭喜你！用了 {attempts} 次猜对了！")
        break
    elif guess < secret:
        print("太小了")
    else:
        print("太大了")
\`\`\`

## 5. 循环的 else 子句

\`\`\`python
# for...else：循环正常结束（没有被 break）才执行 else
numbers = [1, 3, 5, 7, 9]
for num in numbers:
    if num % 2 == 0:
        print("找到偶数")
        break
else:
    print("没有找到偶数")  # 这行会执行
\`\`\`

## 实战：打印图案

\`\`\`python
# 打印直角三角形
rows = 5
for i in range(1, rows + 1):
    print("*" * i)

# 输出：
# *
# **
# ***
# ****
# *****

# 打印等腰三角形
for i in range(1, rows + 1):
    spaces = " " * (rows - i)
    stars = "*" * (2 * i - 1)
    print(spaces + stars)

# 输出：
#     *
#    ***
#   *****
#  *******
# *********
\`\`\`

## 实战：找出列表中的最大值

\`\`\`python
numbers = [23, 45, 12, 67, 34, 89, 56]

# 方法1：用 max() 函数
print(f"最大值: {max(numbers)}")

# 方法2：用循环自己找
max_num = numbers[0]
for num in numbers:
    if num > max_num:
        max_num = num
print(f"最大值: {max_num}")
\`\`\`

试试修改右边的代码，打印你自己的图案！`,
  starterCode: `# 打印九九乘法表
print("=== 九九乘法表 ===")
for i in range(1, 10):
    for j in range(1, i + 1):
        print(f"{j}×{i}={i*j}", end="\\t")
    print()

# break 示例：找到第一个大于50的数
print("\\n=== 找数字 ===")
numbers = [12, 23, 34, 56, 67, 78]
for num in numbers:
    if num > 50:
        print(f"第一个大于50的数: {num}")
        break

# continue 示例：打印1-10的奇数
print("\\n=== 1-10的奇数 ===")
for num in range(1, 11):
    if num % 2 == 0:
        continue
    print(num, end=" ")
print()`,
  exercises: [
    "打印一个倒三角形的星星图案",
    "用嵌套循环打印一个 5×5 的棋盘格（用 ■ 和 □）",
    "写一个程序找出列表中的最小值（不用 min() 函数）",
    "用 break 做一个简单的密码验证（3次机会）",
  ],
};
