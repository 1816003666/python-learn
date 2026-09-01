import type { Lesson } from "./types";

export const lesson25: Lesson = {
  id: "lesson-25",
  title: "毕业项目：综合运用",
  summary: "恭喜你完成所有课程！这是一个综合复习项目。",
  stage: 3,
  difficulty: 3,
  prerequisites: ["lesson-22", "lesson-23", "lesson-24"],
  estimatedTime: 45,
  keyPoints: [
    "综合运用所有知识",
    "项目规划和设计",
    "代码重构和优化",
    "测试和调试",
    "文档编写",
  ],
  explanation: `## 毕业项目：展示你的学习成果 🎓

恭喜你完成了所有 25 节课！这是一个综合复习项目，帮助你巩固所学知识。

## 项目要求

选择一个你感兴趣的主题，综合运用以下知识：

### 必须包含的知识点
- ✅ 变量和数据类型
- ✅ 条件判断（if/elif/else）
- ✅ 循环（for/while）
- ✅ 函数定义和调用
- ✅ 列表、字典、元组、集合
- ✅ 字符串处理
- ✅ 错误处理（try/except）
- ✅ 模块导入（random, datetime 等）

### 项目建议

#### 1. 学生管理系统
- 添加、删除、修改学生信息
- 录入和查询成绩
- 统计班级平均分、最高分
- 生成成绩单

#### 2. 图书借阅系统
- 图书信息管理（添加、删除、查询）
- 借阅和归还功能
- 逾期提醒
- 统计分析（最受欢迎的书）

#### 3. 简单游戏
- 文字冒险游戏
- 井字棋
- 21点扑克游戏
- 贪吃蛇（进阶）

#### 4. 数据分析工具
- CSV 文件读取和分析
- 数据统计和可视化
- 生成报告

#### 5. 生活实用工具
- 日程管理器
- 家庭账本
- 健康数据追踪
- 学习计划生成器

## 项目开发流程

### 第一步：需求分析（10分钟）
- 明确项目要解决的问题
- 列出核心功能
- 设计数据结构

### 第二步：设计架构（10分钟）
- 划分功能模块
- 设计函数接口
- 规划数据流

### 第三步：编码实现（20分钟）
- 逐个实现功能模块
- 注意代码规范
- 添加注释

### 第四步：测试调试（10分钟）
- 测试每个功能
- 处理边界情况
- 修复 bug

### 第五步：优化完善（10分钟）
- 优化用户体验
- 添加错误处理
- 完善文档

## 代码质量要求

### 1. 可读性
\`\`\`python
# ❌ 不好的写法
def calc(a,b,c):
    return a*b+c

# ✅ 好的写法
def calculate_total(price, quantity, shipping_fee):
    """计算订单总价"""
    return price * quantity + shipping_fee
\`\`\`

### 2. 错误处理
\`\`\`python
# ❌ 不好的写法
age = int(input("年龄: "))

# ✅ 好的写法
try:
    age = int(input("年龄: "))
    if age < 0 or age > 150:
        raise ValueError("年龄不合理")
except ValueError as e:
    print(f"输入错误: {e}")
\`\`\`

### 3. 函数设计
\`\`\`python
# ❌ 不好的写法：一个函数做太多事
def process():
    # 100行代码...

# ✅ 好的写法：职责单一
def get_user_input():
    """获取用户输入"""
    pass

def validate_data(data):
    """验证数据"""
    pass

def save_to_file(data):
    """保存数据"""
    pass
\`\`\`

## 项目评估标准

- **功能完整性**（40%）：实现了所有核心功能
- **代码质量**（30%）：可读性好、有注释、结构清晰
- **错误处理**（15%）：能处理异常情况
- **创新性**（15%）：有独特的功能或设计

## 学习成果展示

完成这个项目后，你已经掌握了：

✅ **Python 基础语法**：变量、数据类型、运算符  
✅ **流程控制**：条件判断、循环  
✅ **数据结构**：列表、字典、元组、集合  
✅ **函数编程**：定义、参数、返回值、作用域  
✅ **字符串处理**：切片、方法、格式化  
✅ **错误处理**：try/except、异常类型  
✅ **模块使用**：random、math、datetime  
✅ **项目开发**：需求分析、设计、编码、测试  

## 下一步学习建议

1. **Web 开发**：学习 Flask 或 Django
2. **数据分析**：学习 pandas、numpy、matplotlib
3. **自动化**：学习爬虫、办公自动化
4. **机器学习**：学习 scikit-learn、tensorflow
5. **游戏开发**：学习 pygame

右边的代码是一个项目模板，试试开始你的毕业项目吧！`,
  starterCode: `# 毕业项目：学生成绩管理系统

students = []

def add_student():
    """添加学生"""
    name = input("姓名: ")
    students.append({"name": name, "scores": []})
    print(f"✅ 已添加学生: {name}")

def add_score():
    """录入成绩"""
    name = input("学生姓名: ")
    for s in students:
        if s["name"] == name:
            score = float(input("成绩: "))
            s["scores"].append(score)
            print("✅ 成绩已录入")
            return
    print("❌ 未找到该学生")

def show_student():
    """查看学生信息"""
    name = input("学生姓名: ")
    for s in students:
        if s["name"] == name:
            scores = s["scores"]
            if scores:
                avg = sum(scores) / len(scores)
                print(f"{name}: 成绩 {scores}, 平均分 {avg:.1f}")
            else:
                print(f"{name}: 暂无成绩")
            return
    print("❌ 未找到该学生")

def show_all():
    """显示所有学生"""
    if not students:
        print("暂无学生")
        return
    
    print("\\n=== 所有学生 ===")
    for s in students:
        scores = s["scores"]
        if scores:
            avg = sum(scores) / len(scores)
            print(f"{s['name']}: 平均分 {avg:.1f} ({len(scores)}门)")
        else:
            print(f"{s['name']}: 暂无成绩")

def main():
    while True:
        print("\\n=== 学生管理系统 ===")
        print("1. 添加学生")
        print("2. 录入成绩")
        print("3. 查看学生")
        print("4. 查看全部")
        print("0. 退出")
        
        choice = input("选择: ")
        
        if choice == "1":
            add_student()
        elif choice == "2":
            add_score()
        elif choice == "3":
            show_student()
        elif choice == "4":
            show_all()
        elif choice == "0":
            break

# 演示
print("=== 毕业项目：学生管理系统 ===")
print("这是一个基础框架，你可以：")
print("1. 完善现有功能")
print("2. 添加新功能（删除、修改、排序）")
print("3. 改进用户体验")
print("4. 添加数据持久化")
print("\\n取消注释 main() 启动系统")

# main()  # 取消注释启动`,
  exercises: [
    "完善学生管理系统，添加删除和修改功能",
    "添加成绩排序功能（按平均分排序）",
    "添加统计功能（班级平均分、最高分、最低分）",
    "开始你自己的毕业项目",
  ],
};
