import type { Lesson } from "./types";

export const lesson20: Lesson = {
  id: "lesson-20",
  title: "模块与库",
  summary: "使用 import 导入工具箱，站在巨人的肩膀上。",
  stage: 3,
  difficulty: 2,
  prerequisites: ["lesson-9"],
  estimatedTime: 20,
  keyPoints: [
    "import 导入模块",
    "常用内置模块",
    "from...import 导入特定功能",
    "as 别名",
    "random, math, datetime 模块",
  ],
  explanation: `## 模块与库：Python 的工具箱 🧰

Python 有强大的标准库，就像一个装满工具的百宝箱，你可以直接拿来用！

## 1. 导入模块

\`\`\`python
# 方式1：导入整个模块
import math
print(math.sqrt(16))  # 4.0
print(math.pi)        # 3.14159...

# 方式2：导入特定功能
from math import sqrt, pi
print(sqrt(16))
print(pi)

# 方式3：使用别名
import random as rd
print(rd.randint(1, 10))
\`\`\`

## 2. random 模块：随机数生成

\`\`\`python
import random

# 随机整数
print(random.randint(1, 100))  # 1-100的随机数

# 随机选择
fruits = ["苹果", "香蕉", "橙子"]
print(random.choice(fruits))

# 随机打乱
cards = [1, 2, 3, 4, 5]
random.shuffle(cards)
print(cards)

# 随机浮点数
print(random.random())  # 0-1之间的随机小数
print(random.uniform(1, 10))  # 1-10之间的随机小数
\`\`\`

## 3. math 模块：数学运算

\`\`\`python
import math

print(math.sqrt(16))      # 平方根: 4.0
print(math.pow(2, 3))     # 幂: 8.0
print(math.floor(3.7))    # 向下取整: 3
print(math.ceil(3.2))     # 向上取整: 4
print(math.pi)            # 圆周率
print(math.e)             # 自然常数

# 三角函数
print(math.sin(math.pi / 2))  # 1.0
print(math.cos(0))            # 1.0
\`\`\`

## 4. datetime 模块：日期和时间

\`\`\`python
import datetime

# 获取当前时间
now = datetime.datetime.now()
print(now)

# 格式化输出
print(now.strftime("%Y-%m-%d %H:%M:%S"))
print(now.strftime("%Y年%m月%d日"))

# 创建特定日期
birthday = datetime.datetime(2000, 1, 1)
print(birthday)

# 计算时间差
today = datetime.datetime.now()
age = today - birthday
print(f"已经活了 {age.days} 天")
\`\`\`

## 5. string 模块：字符串常量

\`\`\`python
import string

print(string.ascii_lowercase)  # abcdefghijklmnopqrstuvwxyz
print(string.ascii_uppercase)  # ABCDEFGHIJKLMNOPQRSTUVWXYZ
print(string.digits)           # 0123456789
print(string.punctuation)      # !"#$%&'()*+,-./:;<=>?@[\\]^_\`{|}~
\`\`\`

## 实战：抽奖程序

\`\`\`python
import random

def lottery():
    participants = ["小明", "小红", "小李", "小王", "小张", "小陈"]
    
    print("=== 抽奖开始 ===")
    print(f"参与人数: {len(participants)}")
    
    # 抽一等奖（1人）
    first_prize = random.choice(participants)
    participants.remove(first_prize)
    print(f"\\n🥇 一等奖: {first_prize}")
    
    # 抽二等奖（2人）
    second_prize = random.sample(participants, 2)
    for name in second_prize:
        participants.remove(name)
    print(f"🥈 二等奖: {', '.join(second_prize)}")
    
    # 抽三等奖（3人）
    third_prize = random.sample(participants, 3)
    print(f"🥉 三等奖: {', '.join(third_prize)}")

lottery()
\`\`\`

试试修改右边的代码，创建你自己的抽奖程序！`,
  starterCode: `# 抽奖程序
import random
import datetime

def lottery():
    participants = ["小明", "小红", "小李", "小王", "小张", "小陈"]
    
    print("=== 幸运抽奖 ===")
    print(f"时间: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"参与人数: {len(participants)}\\n")
    
    # 抽一等奖
    first = random.choice(participants)
    participants.remove(first)
    print(f"🥇 一等奖: {first}")
    
    # 抽二等奖
    if len(participants) >= 2:
        second = random.sample(participants, 2)
        for name in second:
            participants.remove(name)
        print(f"🥈 二等奖: {', '.join(second)}")

lottery()

# 数学运算示例
import math
print(f"\\n圆的面积（半径5）: {math.pi * 5 ** 2:.2f}")
print(f"16的平方根: {math.sqrt(16)}")`,
  exercises: [
    "用 random 模块写一个掷骰子程序（1-6点）",
    "用 datetime 计算你的出生到今天有多少天",
    "写一个程序生成5个1-33的红球和1个1-16的蓝球（双色球）",
    "用 math 模块计算圆的周长和面积",
  ],
};
