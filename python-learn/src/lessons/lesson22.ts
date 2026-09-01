import type { Lesson } from "./types";

export const lesson22: Lesson = {
  id: "lesson-22",
  title: "综合项目：记账小程序",
  summary: "做一个实用的记账工具，管理你的日常收支。",
  stage: 3,
  difficulty: 3,
  prerequisites: ["lesson-13", "lesson-17", "lesson-21"],
  estimatedTime: 35,
  keyPoints: [
    "综合运用所有数据结构",
    "函数模块化设计",
    "用户交互流程",
    "数据统计和分析",
    "实用的生活工具",
  ],
  explanation: `## 记账小程序：管理你的钱包 💰

这个项目将帮你记录和分析日常收支，学会理财从记账开始！

## 功能需求

1. **添加记录**：记录收入和支出
2. **查看账单**：显示所有记录
3. **统计分析**：计算总收入、总支出、余额
4. **分类统计**：按类别统计支出
5. **查询功能**：按日期或类别查询

## 数据结构设计

\`\`\`python
# 每条记录
record = {
    "date": "2024-01-15",
    "type": "支出",  # 或 "收入"
    "category": "餐饮",
    "amount": 35.5,
    "note": "午餐"
}

# 所有记录存储在列表中
records = []
\`\`\`

## 功能模块设计

\`\`\`python
def add_record():
    """添加一条记录"""
    pass

def show_all_records():
    """显示所有记录"""
    pass

def show_statistics():
    """显示统计信息"""
    pass

def show_by_category():
    """按类别统计"""
    pass

def main_menu():
    """主菜单"""
    pass
\`\`\`

## 核心功能实现

### 1. 添加记录

\`\`\`python
def add_record(records):
    print("\\n=== 添加记录 ===")
    
    # 获取类型
    while True:
        record_type = input("类型 (1-收入, 2-支出): ")
        if record_type in ["1", "2"]:
            record_type = "收入" if record_type == "1" else "支出"
            break
        print("输入无效，请重试")
    
    # 获取金额
    while True:
        try:
            amount = float(input("金额: "))
            if amount > 0:
                break
            print("金额必须大于0")
        except ValueError:
            print("请输入有效的数字")
    
    # 获取类别和备注
    category = input("类别 (如: 餐饮/交通/购物): ")
    note = input("备注: ")
    
    # 创建记录
    record = {
        "type": record_type,
        "category": category,
        "amount": amount,
        "note": note
    }
    records.append(record)
    print("✅ 记录添加成功！")
\`\`\`

### 2. 统计功能

\`\`\`python
def show_statistics(records):
    if not records:
        print("暂无记录")
        return
    
    total_income = sum(r["amount"] for r in records if r["type"] == "收入")
    total_expense = sum(r["amount"] for r in records if r["type"] == "支出")
    balance = total_income - total_expense
    
    print("\\n=== 财务统计 ===")
    print(f"总收入: ¥{total_income:.2f}")
    print(f"总支出: ¥{total_expense:.2f}")
    print(f"余额: ¥{balance:.2f}")
\`\`\`

### 3. 分类统计

\`\`\`python
def show_by_category(records):
    categories = {}
    
    for record in records:
        if record["type"] == "支出":
            cat = record["category"]
            categories[cat] = categories.get(cat, 0) + record["amount"]
    
    print("\\n=== 支出分类统计 ===")
    for cat, amount in sorted(categories.items(), key=lambda x: x[1], reverse=True):
        print(f"{cat}: ¥{amount:.2f}")
\`\`\`

## 进阶功能（选做）

- **预算提醒**：设置月度预算，超支时提醒
- **数据持久化**：保存到文件，下次启动时加载
- **图表展示**：用字符画出支出趋势图
- **导出报表**：生成月度报告
- **多账户支持**：现金、银行卡、支付宝等

## 扩展挑战

1. **数据验证**：确保日期格式正确
2. **搜索功能**：按关键词搜索记录
3. **编辑和删除**：修改或删除已有记录
4. **定期统计**：周报、月报、年报

右边的代码是一个基础版本，试试运行它，然后添加更多功能！`,
  starterCode: `# 记账小程序
records = []

def add_record():
    print("\\n=== 添加记录 ===")
    record_type = input("类型 (1-收入, 2-支出): ")
    record_type = "收入" if record_type == "1" else "支出"
    
    amount = float(input("金额: "))
    category = input("类别: ")
    note = input("备注: ")
    
    record = {
        "type": record_type,
        "category": category,
        "amount": amount,
        "note": note
    }
    records.append(record)
    print("✅ 记录添加成功！")

def show_all():
    if not records:
        print("暂无记录")
        return
    
    print("\\n=== 所有记录 ===")
    for i, r in enumerate(records, 1):
        print(f"{i}. [{r['type']}] {r['category']}: ¥{r['amount']:.2f} - {r['note']}")

def show_stats():
    if not records:
        print("暂无记录")
        return
    
    income = sum(r["amount"] for r in records if r["type"] == "收入")
    expense = sum(r["amount"] for r in records if r["type"] == "支出")
    
    print("\\n=== 统计 ===")
    print(f"总收入: ¥{income:.2f}")
    print(f"总支出: ¥{expense:.2f}")
    print(f"余额: ¥{income - expense:.2f}")

# 示例数据
records.append({"type": "收入", "category": "工资", "amount": 5000, "note": "1月工资"})
records.append({"type": "支出", "category": "餐饮", "amount": 35.5, "note": "午餐"})
records.append({"type": "支出", "category": "交通", "amount": 10, "note": "地铁"})

# 演示
print("=== 记账小程序 ===")
show_all()
show_stats()

# 取消注释来交互
# while True:
#     print("\\n1.添加 2.查看 3.统计 4.退出")
#     choice = input("选择: ")
#     if choice == "1":
#         add_record()
#     elif choice == "2":
#         show_all()
#     elif choice == "3":
#         show_stats()
#     elif choice == "4":
#         break`,
  exercises: [
    "运行程序，查看示例数据的统计结果",
    "添加按类别统计功能",
    "添加删除记录的功能",
    "添加预算提醒功能（设置月度预算，超支时警告）",
  ],
};
