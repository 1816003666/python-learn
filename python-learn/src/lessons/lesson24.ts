import type { Lesson } from "./types";

export const lesson24: Lesson = {
  id: "lesson-24",
  title: "综合项目：个人小助手",
  summary: "综合运用所有知识，做一个功能丰富的个人助手。",
  stage: 3,
  difficulty: 3,
  prerequisites: ["lesson-17", "lesson-19", "lesson-20"],
  estimatedTime: 40,
  keyPoints: [
    "模块化程序设计",
    "多功能集成",
    "用户界面设计",
    "错误处理",
    "代码组织和重构",
  ],
  explanation: `## 个人小助手：你的全能工具箱 🎯

这是最后一个项目，将综合运用你学到的所有知识，做一个功能丰富的个人助手！

## 功能模块

1. **计算器**：基础运算、科学计算
2. **记事本**：添加、查看、删除笔记
3. **倒计时器**：设置提醒
4. **密码生成器**：生成安全密码
5. **单位换算**：长度、重量、温度换算
6. **随机工具**：骰子、硬币、随机数

## 程序架构

\`\`\`python
def main():
    """主程序"""
    while True:
        show_menu()
        choice = get_choice()
        
        if choice == "1":
            calculator()
        elif choice == "2":
            notebook()
        elif choice == "3":
            countdown_timer()
        elif choice == "4":
            password_generator()
        elif choice == "5":
            unit_converter()
        elif choice == "6":
            random_tools()
        elif choice == "0":
            print("再见！")
            break
        else:
            print("无效的选择")

def show_menu():
    """显示主菜单"""
    print("\\n=== 个人小助手 ===")
    print("1. 计算器")
    print("2. 记事本")
    print("3. 倒计时器")
    print("4. 密码生成器")
    print("5. 单位换算")
    print("6. 随机工具")
    print("0. 退出")
\`\`\`

## 模块实现示例

### 1. 计算器模块

\`\`\`python
def calculator():
    print("\\n=== 计算器 ===")
    try:
        num1 = float(input("第一个数: "))
        op = input("运算符 (+, -, *, /): ")
        num2 = float(input("第二个数: "))
        
        if op == "+":
            result = num1 + num2
        elif op == "-":
            result = num1 - num2
        elif op == "*":
            result = num1 * num2
        elif op == "/":
            if num2 == 0:
                print("错误：除数不能为0")
                return
            result = num1 / num2
        else:
            print("不支持的运算符")
            return
        
        print(f"结果: {result}")
    except ValueError:
        print("输入错误")
\`\`\`

### 2. 记事本模块

\`\`\`python
notes = []

def notebook():
    while True:
        print("\\n=== 记事本 ===")
        print("1. 添加笔记")
        print("2. 查看笔记")
        print("3. 删除笔记")
        print("0. 返回")
        
        choice = input("选择: ")
        
        if choice == "1":
            note = input("输入笔记: ")
            notes.append(note)
            print("✅ 笔记已保存")
        elif choice == "2":
            if not notes:
                print("暂无笔记")
            else:
                for i, note in enumerate(notes, 1):
                    print(f"{i}. {note}")
        elif choice == "3":
            if not notes:
                print("暂无笔记")
            else:
                idx = int(input("删除第几条: ")) - 1
                if 0 <= idx < len(notes):
                    notes.pop(idx)
                    print("✅ 已删除")
        elif choice == "0":
            break
\`\`\`

### 3. 单位换算模块

\`\`\`python
def unit_converter():
    print("\\n=== 单位换算 ===")
    print("1. 长度 (米 ↔ 英尺)")
    print("2. 重量 (公斤 ↔ 磅)")
    print("3. 温度 (摄氏 ↔ 华氏)")
    
    choice = input("选择: ")
    
    if choice == "1":
        value = float(input("输入数值: "))
        unit = input("单位 (m/ft): ")
        if unit == "m":
            print(f"{value}米 = {value * 3.28084:.2f}英尺")
        else:
            print(f"{value}英尺 = {value / 3.28084:.2f}米")
    
    elif choice == "3":
        value = float(input("输入温度: "))
        unit = input("单位 (C/F): ")
        if unit.upper() == "C":
            print(f"{value}°C = {value * 9/5 + 32:.1f}°F")
        else:
            print(f"{value}°F = {(value - 32) * 5/9:.1f}°C")
\`\`\`

## 进阶功能（选做）

- **数据持久化**：保存笔记和设置到文件
- **定时任务**：定时提醒功能
- **天气查询**：调用 API 获取天气（需要网络）
- **待办事项**：任务管理功能
- **日记功能**：带日期的日记本

## 扩展挑战

1. **图形界面**：使用 tkinter 创建 GUI（进阶）
2. **语音助手**：添加语音识别和合成
3. **数据可视化**：用图表展示数据
4. **云同步**：同步数据到云端

## 项目总结

完成这个项目，你将掌握：
- ✅ 函数设计和模块化
- ✅ 数据结构的综合运用
- ✅ 用户交互和错误处理
- ✅ 程序架构设计
- ✅ 代码组织和注释

右边的代码是一个基础框架，试试完善它！`,
  starterCode: `# 个人小助手
import random
import string

def calculator():
    print("\\n=== 计算器 ===")
    try:
        num1 = float(input("第一个数: "))
        op = input("运算符: ")
        num2 = float(input("第二个数: "))
        
        if op == "+":
            print(f"结果: {num1 + num2}")
        elif op == "-":
            print(f"结果: {num1 - num2}")
        elif op == "*":
            print(f"结果: {num1 * num2}")
        elif op == "/":
            if num2 != 0:
                print(f"结果: {num1 / num2}")
            else:
                print("除数不能为0")
    except ValueError:
        print("输入错误")

def password_gen():
    print("\\n=== 密码生成器 ===")
    length = int(input("密码长度: "))
    chars = string.ascii_letters + string.digits + "!@#$%"
    password = "".join(random.choice(chars) for _ in range(length))
    print(f"生成的密码: {password}")

def dice():
    print("\\n=== 掷骰子 ===")
    result = random.randint(1, 6)
    print(f"🎲 你掷出了: {result}")

def main():
    while True:
        print("\\n=== 个人小助手 ===")
        print("1. 计算器")
        print("2. 密码生成器")
        print("3. 掷骰子")
        print("0. 退出")
        
        choice = input("选择: ")
        
        if choice == "1":
            calculator()
        elif choice == "2":
            password_gen()
        elif choice == "3":
            dice()
        elif choice == "0":
            print("再见！")
            break
        else:
            print("无效的选择")

# 演示模式（注释掉交互）
print("=== 个人小助手演示 ===")
print("功能列表：")
print("1. 计算器 - 基础运算")
print("2. 密码生成器 - 生成安全密码")
print("3. 掷骰子 - 随机数生成")
print("\\n取消注释 main() 来启动交互模式")

# main()  # 取消注释启动交互`,
  exercises: [
    "运行程序，测试各个功能模块",
    "添加记事本功能（添加、查看、删除笔记）",
    "添加单位换算功能（长度、重量、温度）",
    "添加倒计时器功能",
  ],
};
