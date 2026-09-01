import type { Lesson } from "./types";

export const lesson15: Lesson = {
  id: "lesson-15",
  title: "条件进阶",
  summary: "嵌套条件、逻辑运算符，让判断更灵活。",
  stage: 2,
  difficulty: 3,
  prerequisites: ["lesson-5"],
  estimatedTime: 22,
  keyPoints: [
    "逻辑运算符：and, or, not",
    "嵌套 if 语句",
    "elif 多分支",
    "in 判断成员",
    "三元运算符",
  ],
  explanation: `## 条件判断的高级技巧 🎭

你已经学会了基础的 if/else，现在让我们学习更复杂的条件判断！

## 1. 逻辑运算符：组合多个条件

\`\`\`python
age = 18
has_ticket = True

# and：两个条件都满足
if age >= 18 and has_ticket:
    print("可以入场")

# or：至少一个条件满足
is_weekend = True
is_holiday = False
if is_weekend or is_holiday:
    print("可以休息")

# not：取反
is_raining = False
if not is_raining:
    print("出去玩")
\`\`\`

## 2. 嵌套条件：条件里面还有条件

\`\`\`python
score = 85

if score >= 60:
    print("及格了！")
    if score >= 90:
        print("优秀！")
    elif score >= 80:
        print("良好！")
    else:
        print("继续努力！")
else:
    print("不及格，要加油哦")
\`\`\`

## 3. elif：多分支选择

\`\`\`python
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"你的等级是: {grade}")
\`\`\`

## 4. in：判断是否在其中

\`\`\`python
# 判断元素是否在列表中
fruits = ["苹果", "香蕉", "橙子"]
if "苹果" in fruits:
    print("有苹果")

# 判断字符是否在字符串中
name = "Python"
if "Py" in name:
    print("包含 Py")

# 判断键是否在字典中
student = {"name": "小明", "age": 16}
if "name" in student:
    print("有名字")
\`\`\`

## 5. 三元运算符：一行代码搞定条件

\`\`\`python
# 传统写法
age = 18
if age >= 18:
    status = "成年"
else:
    status = "未成年"

# 三元运算符：一行搞定
status = "成年" if age >= 18 else "未成年"
print(status)
\`\`\`

## 实战：BMI 健康指数计算

\`\`\`python
height = 1.75  # 米
weight = 65    # 公斤

# 计算 BMI
bmi = weight / (height ** 2)
print(f"你的 BMI: {bmi:.1f}")

# 判断健康状况
if bmi < 18.5:
    status = "偏瘦"
    advice = "多吃点，注意营养"
elif bmi < 24:
    status = "正常"
    advice = "继续保持"
elif bmi < 28:
    status = "偏胖"
    advice = "适当运动，控制饮食"
else:
    status = "肥胖"
    advice = "需要减肥了，建议咨询医生"

print(f"状态: {status}")
print(f"建议: {advice}")
\`\`\`

试试修改右边的代码，计算你自己的 BMI！`,
  starterCode: `# BMI 健康指数计算
height = 1.75  # 米
weight = 65    # 公斤

bmi = weight / (height ** 2)
print(f"你的 BMI: {bmi:.1f}")

if bmi < 18.5:
    status = "偏瘦"
    advice = "多吃点，注意营养"
elif bmi < 24:
    status = "正常"
    advice = "继续保持"
elif bmi < 28:
    status = "偏胖"
    advice = "适当运动，控制饮食"
else:
    status = "肥胖"
    advice = "需要减肥了"

print(f"状态: {status}")
print(f"建议: {advice}")

# 逻辑运算符示例
age = 18
has_id = True
if age >= 18 and has_id:
    print("\\n可以进入")

# in 运算符
vip_members = ["小明", "小红", "小李"]
name = "小明"
if name in vip_members:
    print(f"{name} 是VIP会员")`,
  exercises: [
    "修改身高体重，计算你自己的 BMI",
    "写一个程序判断一个年份是否是闰年（能被4整除但不能被100整除，或能被400整除）",
    "用逻辑运算符判断一个人是否可以开车（年龄>=18 且 有驾照）",
    "用三元运算符判断一个数是奇数还是偶数",
  ],
};
