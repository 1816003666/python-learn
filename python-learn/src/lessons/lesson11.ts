import type { Lesson } from "./types";

export const lesson11: Lesson = {
  id: "lesson-11",
  title: "字符串进阶",
  summary: "掌握字符串的强大功能：切片、查找、替换和格式化。",
  stage: 2,
  difficulty: 2,
  prerequisites: ["lesson-4"],
  estimatedTime: 20,
  keyPoints: [
    "字符串切片 [start:end]",
    "常用方法：upper(), lower(), replace()",
    "find() 查找子字符串",
    "split() 分割字符串",
    "join() 连接字符串",
  ],
  explanation: `## 字符串的超能力 🚀

你已经学会了创建字符串，现在让我们解锁字符串的更多强大功能！

## 1. 切片：取出字符串的一部分

切片就像切蛋糕，你可以取出字符串的任意一段：

\`\`\`python
text = "Python编程"
print(text[0:6])   # 输出: Python（从0到6，不包含6）
print(text[6:])    # 输出: 编程（从6到结尾）
print(text[:6])    # 输出: Python（从开头到6）
print(text[-2:])   # 输出: 编程（最后2个字符）
\`\`\`

## 2. 大小写转换

\`\`\`python
name = "python"
print(name.upper())      # PYTHON（全部大写）
print(name.capitalize()) # Python（首字母大写）

title = "HELLO"
print(title.lower())     # hello（全部小写）
\`\`\`

## 3. 查找和替换

\`\`\`python
sentence = "我喜欢学习Python"

# 查找
print(sentence.find("Python"))  # 输出: 5（找到的位置）
print(sentence.find("Java"))    # 输出: -1（没找到）

# 替换
new_sentence = sentence.replace("Python", "编程")
print(new_sentence)  # 我喜欢学习编程
\`\`\`

## 4. 分割和连接

\`\`\`python
# 分割：把字符串变成列表
data = "苹果,香蕉,橙子"
fruits = data.split(",")
print(fruits)  # ['苹果', '香蕉', '橙子']

# 连接：把列表变成字符串
words = ["Python", "很", "有趣"]
sentence = "".join(words)
print(sentence)  # Python很有趣
\`\`\`

## 实战：制作个性化名片

\`\`\`python
name = "小明"
age = 16
hobby = "编程"

# 使用 f-string 格式化
card = f"""
╔════════════════════╗
  姓名: {name}
  年龄: {age} 岁
  爱好: {hobby}
╚════════════════════╝
"""
print(card)
\`\`\`

试试修改右边的代码，制作你自己的名片吧！`,
  starterCode: `# 制作个性化名片
name = "甘雨"
age = 3000
hobby = "陪你学Python"

card = f"""
╔════════════════════╗
  姓名: {name}
  年龄: {age} 岁
  爱好: {hobby}
╚════════════════════╝
"""
print(card)

# 试试字符串方法
text = "python programming"
print(text.upper())
print(text.replace("programming", "真有趣"))`,
  exercises: [
    "修改名片内容，换成你自己的信息",
    "用切片取出 'Python编程' 的前6个字符",
    "把 'I love python' 变成全大写，并替换成 'I love coding'",
    "用 split() 把 '2024-01-15' 分割成年、月、日",
  ],
};
