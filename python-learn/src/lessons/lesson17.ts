import type { Lesson } from "./types";

export const lesson17: Lesson = {
  id: "lesson-17",
  title: "函数进阶",
  summary: "默认参数、多个返回值和作用域，让函数更灵活。",
  stage: 2,
  difficulty: 3,
  prerequisites: ["lesson-9"],
  estimatedTime: 25,
  keyPoints: [
    "默认参数值",
    "多个返回值",
    "关键字参数",
    "局部变量和全局变量",
    "*args 和 **kwargs",
  ],
  explanation: `## 函数的高级技巧 🛠️

你已经会定义简单的函数了，现在让我们学习函数的高级功能！

## 1. 默认参数：给参数一个默认值

\`\`\`python
def greet(name, greeting="你好"):
    print(f"{greeting}，{name}！")

greet("小明")           # 你好，小明！
greet("小红", "早上好")  # 早上好，小红！
\`\`\`

## 2. 多个返回值：用元组返回多个值

\`\`\`python
def calculate(a, b):
    sum_result = a + b
    diff_result = a - b
    product = a * b
    quotient = a / b if b != 0 else 0
    return sum_result, diff_result, product, quotient

# 解包多个返回值
s, d, p, q = calculate(10, 5)
print(f"和: {s}, 差: {d}, 积: {p}, 商: {q}")
\`\`\`

## 3. 关键字参数：按名字传参

\`\`\`python
def create_profile(name, age, city):
    print(f"姓名: {name}, 年龄: {age}, 城市: {city}")

# 按位置传参
create_profile("小明", 16, "北京")

# 按关键字传参（顺序可以不同）
create_profile(city="上海", name="小红", age=17)
\`\`\`

## 4. 作用域：变量的有效范围

\`\`\`python
# 全局变量
global_var = "我是全局变量"

def my_function():
    # 局部变量
    local_var = "我是局部变量"
    print(global_var)  # 可以访问全局变量
    print(local_var)

my_function()
print(global_var)  # ✅ 可以访问
# print(local_var)   # ❌ 错误！局部变量在函数外不可访问

# 在函数中修改全局变量
count = 0

def increment():
    global count  # 声明使用全局变量
    count += 1

increment()
print(count)  # 1
\`\`\`

## 5. *args：接收任意数量的参数

\`\`\`python
def sum_all(*numbers):
    total = 0
    for num in numbers:
        total += num
    return total

print(sum_all(1, 2))        # 3
print(sum_all(1, 2, 3, 4))  # 10
print(sum_all(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))  # 55
\`\`\`

## 实战：密码生成器

\`\`\`python
import random
import string

def generate_password(length=8, use_digits=True, use_symbols=False):
    """生成随机密码"""
    # 基础字符：大小写字母
    chars = string.ascii_letters
    
    # 添加数字
    if use_digits:
        chars += string.digits
    
    # 添加特殊符号
    if use_symbols:
        chars += "!@#$%^&*"
    
    # 生成密码
    password = ""
    for _ in range(length):
        password += random.choice(chars)
    
    return password

# 生成不同强度的密码
print("简单密码:", generate_password(6, use_digits=False))
print("标准密码:", generate_password(8))
print("强密码:", generate_password(12, use_symbols=True))
\`\`\`

试试修改右边的代码，生成你自己的密码！`,
  starterCode: `# 密码生成器
import random
import string

def generate_password(length=8, use_digits=True, use_symbols=False):
    chars = string.ascii_letters
    if use_digits:
        chars += string.digits
    if use_symbols:
        chars += "!@#$%^&*"
    
    password = ""
    for _ in range(length):
        password += random.choice(chars)
    return password

print("=== 密码生成器 ===")
print("简单密码:", generate_password(6, use_digits=False))
print("标准密码:", generate_password(8))
print("强密码:", generate_password(12, use_symbols=True))

# 多返回值示例
def get_user_info():
    name = "小明"
    age = 16
    city = "北京"
    return name, age, city

n, a, c = get_user_info()
print(f"\\n用户信息: {n}, {a}岁, 来自{c}")

# 默认参数示例
def greet(name, greeting="你好"):
    return f"{greeting}，{name}！"

print(greet("小红"))
print(greet("小李", "早上好"))`,
  exercises: [
    "修改密码生成器，生成一个16位包含所有字符类型的强密码",
    "写一个函数计算圆的面积和周长（返回多个值）",
    "写一个函数统计文本中字母、数字和其他字符的数量",
    "用 *args 写一个函数计算任意多个数字的平均值",
  ],
};
