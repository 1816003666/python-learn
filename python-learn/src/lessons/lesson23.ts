import type { Lesson } from "./types";

export const lesson23: Lesson = {
  id: "lesson-23",
  title: "综合项目：文本分析器",
  summary: "分析文本数据，统计字数、词频等信息。",
  stage: 3,
  difficulty: 3,
  prerequisites: ["lesson-11", "lesson-13", "lesson-21"],
  estimatedTime: 30,
  keyPoints: [
    "字符串处理技巧",
    "字典统计数据",
    "文本清洗和分析",
    "词频统计",
    "数据可视化（字符图）",
  ],
  explanation: `## 文本分析器：洞察文字的秘密 📊

这个项目将教你分析文本数据，统计字数、找出高频词，就像做数据分析一样！

## 功能需求

1. **基础统计**：字符数、单词数、行数
2. **词频统计**：找出最常用的词
3. **字符分析**：统计字母、数字、符号
4. **句子分析**：平均句长、最长句子
5. **关键词提取**：找出重要词汇

## 核心技术

### 1. 基础统计

\`\`\`python
text = "Python is awesome. Python is powerful."

# 字符数
char_count = len(text)

# 单词数
words = text.split()
word_count = len(words)

# 行数
lines = text.split("\\n")
line_count = len(lines)

print(f"字符: {char_count}, 单词: {word_count}, 行: {line_count}")
\`\`\`

### 2. 词频统计

\`\`\`python
def count_words(text):
    # 转小写，去除标点
    text = text.lower()
    for char in ".,!?;:":
        text = text.replace(char, "")
    
    # 分词
    words = text.split()
    
    # 统计词频
    word_freq = {}
    for word in words:
        word_freq[word] = word_freq.get(word, 0) + 1
    
    return word_freq

text = "Python is great. Python is easy. I love Python!"
freq = count_words(text)

# 排序并显示前5名
top_words = sorted(freq.items(), key=lambda x: x[1], reverse=True)[:5]
for word, count in top_words:
    print(f"{word}: {count}次")
\`\`\`

### 3. 字符类型分析

\`\`\`python
def analyze_chars(text):
    letters = 0
    digits = 0
    spaces = 0
    others = 0
    
    for char in text:
        if char.isalpha():
            letters += 1
        elif char.isdigit():
            digits += 1
        elif char.isspace():
            spaces += 1
        else:
            others += 1
    
    return {
        "字母": letters,
        "数字": digits,
        "空格": spaces,
        "其他": others
    }
\`\`\`

### 4. 可视化词频

\`\`\`python
def visualize_freq(word_freq, top_n=10):
    # 取前N个高频词
    top_words = sorted(word_freq.items(), key=lambda x: x[1], reverse=True)[:top_n]
    
    # 找出最大次数，用于缩放
    max_count = top_words[0][1] if top_words else 1
    
    print("\\n=== 词频统计 ===")
    for word, count in top_words:
        bar = "█" * int(count / max_count * 40)
        print(f"{word:15} {bar} {count}")
\`\`\`

## 实战：分析一篇文章

\`\`\`python
article = """
Python is a powerful programming language.
Python is easy to learn and use.
Many people love Python because Python is versatile.
Python can be used for web development, data analysis, and more.
"""

# 统计
print("=== 文本统计 ===")
print(f"字符数: {len(article)}")
print(f"单词数: {len(article.split())}")
print(f"行数: {len(article.strip().split(chr(10)))}")

# 词频
freq = count_words(article)
print(f"\\n不同单词数: {len(freq)}")

# 可视化
visualize_freq(freq, 5)
\`\`\`

## 进阶功能（选做）

- **停用词过滤**：过滤掉"的、是、在"等常见词
- **情感分析**：判断文本是积极还是消极
- **关键词提取**：使用 TF-IDF 算法
- **相似度比较**：比较两篇文章的相似度
- **摘要生成**：自动提取文章要点

## 扩展挑战

1. **多文件分析**：批量分析多个文本文件
2. **词云生成**：用字符画生成词云
3. **语言检测**：判断文本是中文还是英文
4. **可读性评分**：评估文本的阅读难度

右边的代码是一个基础版本，试试分析你自己的文本！`,
  starterCode: `# 文本分析器
def count_words(text):
    text = text.lower()
    for char in ".,!?;:\n":
        text = text.replace(char, " ")
    
    words = text.split()
    word_freq = {}
    for word in words:
        if word:  # 忽略空字符串
            word_freq[word] = word_freq.get(word, 0) + 1
    return word_freq

def visualize_freq(word_freq, top_n=10):
    top_words = sorted(word_freq.items(), key=lambda x: x[1], reverse=True)[:top_n]
    max_count = top_words[0][1] if top_words else 1
    
    print("\\n=== 高频词 TOP {} ===".format(top_n))
    for word, count in top_words:
        bar = "█" * int(count / max_count * 30)
        print(f"{word:15} {bar} {count}")

# 示例文本
article = """
Python is a powerful programming language.
Python is easy to learn and use.
Many people love Python because Python is versatile.
Python can be used for web development, data analysis, and more.
Learning Python is fun and rewarding.
"""

# 基础统计
print("=== 文本统计 ===")
print(f"字符数: {len(article)}")
print(f"单词数: {len(article.split())}")
print(f"行数: {len(article.strip().split(chr(10)))}")

# 词频统计
freq = count_words(article)
print(f"不同单词数: {len(freq)}")

# 可视化
visualize_freq(freq, 5)

# 试试分析你自己的文本
# your_text = \"\"\"
# 在这里粘贴你的文本
# \"\"\"
# your_freq = count_words(your_text)
# visualize_freq(your_freq)`,
  exercises: [
    "修改文章，分析一段你自己的文字",
    "添加停用词过滤（去除 a, is, the 等常见词）",
    "统计文本中字母、数字、空格的数量",
    "找出最长的单词和句子",
  ],
};
