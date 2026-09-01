import type { Lesson } from "./types";

export const lesson19: Lesson = {
  id: "lesson-19",
  title: "错误处理",
  summary: "用 try/except 优雅地处理程序错误。",
  stage: 3,
  difficulty: 3,
  prerequisites: ["lesson-5", "lesson-9"],
  estimatedTime: 20,
  keyPoints: [
    "try/except 捕获异常",
    "常见错误类型",
    "else 和 finally",
    "抛出异常 raise",
    "优雅地处理错误",
  ],
  explanation: `## 错误处理：让程序更健壮 🛡️

程序运行时会遇到各种错误，好的程序应该能优雅地处理这些错误，而不是直接崩溃。

## 1. 基本错误处理

\`\`\`python
# 不使用错误处理（会崩溃）
number = int(input("输入一个数字: "))  # 如果输入字母会报错

# 使用 try/except
try:
    number = int(input("输入一个数字: "))
    print(f"你输入的是: {number}")
except ValueError:
    print("哎呀，这不是一个数字！")
\`\`\`

## 2. 常见错误类型

\`\`\`python
# ValueError：值错误
try:
    age = int("abc")
except ValueError:
    print("无法转换为整数")

# ZeroDivisionError：除以零
try:
    result = 10 / 0
except ZeroDivisionError:
    print("不能除以0")

# KeyError：字典键不存在
try:
    data = {"name": "小明"}
    print(data["age"])
except KeyError:
    print("键不存在")

# IndexError：索引超出范围
try:
    numbers = [1, 2, 3]
    print(numbers[10])
except IndexError:
    print("索引超出范围")
\`\`\`

## 3. 捕获多种错误

\`\`\`python
try:
    num = int(input("输入被除数: "))
    divisor = int(input("输入除数: "))
    result = num / divisor
    print(f"结果: {result}")
except ValueError:
    print("输入必须是数字")
except ZeroDivisionError:
    print("除数不能为0")
\`\`\`

## 4. else 和 finally

\`\`\`python
try:
    num = int(input("输入一个数字: "))
    result = 10 / num
except ValueError:
    print("输入无效")
except ZeroDivisionError:
    print("不能除以0")
else:
    # 没有错误时执行
    print(f"计算成功: {result}")
finally:
    # 无论是否有错误都会执行
    print("程序结束")
\`\`\`

## 5. 主动抛出异常

\`\`\`python
def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("余额不足")
    if amount < 0:
        raise ValueError("金额不能为负数")
    return balance - amount

try:
    balance = 100
    new_balance = withdraw(balance, 150)
except ValueError as e:
    print(f"错误: {e}")
\`\`\`

## 实战：安全的计算器

\`\`\`python
def safe_calculator():
    while True:
        try:
            # 获取输入
            num1 = float(input("\\n输入第一个数字: "))
            op = input("输入运算符 (+, -, *, /): ")
            num2 = float(input("输入第二个数字: "))
            
            # 计算
            if op == "+":
                result = num1 + num2
            elif op == "-":
                result = num1 - num2
            elif op == "*":
                result = num1 * num2
            elif op == "/":
                if num2 == 0:
                    raise ValueError("除数不能为0")
                result = num1 / num2
            else:
                print("不支持的运算符")
                continue
            
            print(f"结果: {result}")
            break
            
        except ValueError as e:
            print(f"错误: {e}")
        except Exception as e:
            print(f"未知错误: {e}")

safe_calculator()
\`\`\`

试试修改右边的代码，让它更健壮！`,
  starterCode: `# 安全的计算器
def safe_divide():
    try:
        num1 = float(input("输入第一个数字: "))
        num2 = float(input("输入第二个数字: "))
        result = num1 / num2
        print(f"结果: {result}")
    except ValueError:
        print("错误：请输入有效的数字")
    except ZeroDivisionError:
        print("错误：除数不能为0")
    else:
        print("计算成功！")
    finally:
        print("感谢使用")

# 测试错误处理
print("=== 除法计算器 ===")
# safe_divide()  # 取消注释来测试

# 示例：处理用户输入
print("\\n=== 年龄验证 ===")
try:
    age = int(input("请输入你的年龄: "))
    if age < 0:
        raise ValueError("年龄不能为负数")
    if age > 150:
        raise ValueError("年龄不太合理")
    print(f"你的年龄是: {age}")
except ValueError as e:
    print(f"输入错误: {e}")`,
  exercises: [
    "写一个函数，安全地获取用户输入的整数",
    "给列表访问添加错误处理，防止索引超出范围",
    "写一个银行取款函数，处理余额不足和非法金额",
    "完善计算器，添加更多错误处理",
  ],
};
