import type { Lesson } from "./types";

export const lesson04: Lesson = {
  id: "lesson-4",
  title: "字符串",
  summary: "文字（字符串）怎么拼接、重复，以及用 f-string 优雅地组合。",
  stage: 1,
  difficulty: 1,
  prerequisites: ["lesson-1", "lesson-2"],
  estimatedTime: 15,
  keyPoints: [
    "字符串用引号创建",
    "字符串拼接用 +",
    "f-string 格式化",
    "len() 获取长度",
  ],
  explanation: `## 什么是字符串

被引号包起来的内容就是**字符串（string）**，也就是一段文字。单引号 \`' '\` 和双引号 \`" "\` 都行，但要成对。

\`\`\`python
hello = '你好'
world = "世界"
\`\`\`

## 拼接与重复

用 \`+\` 把两段文字接起来；用 \`*\` 把文字重复多次：

\`\`\`python
print("你好" + "世界")     # 你好世界
print("喵" * 3)            # 喵喵喵
\`\`\`

> 文字和数字不能直接相加，要先用 \`str()\` 把数字变成文字。

## f-string：最舒服的组合方式

在字符串前面加 \`f\`，里面用 \`{变量}\` 直接嵌入内容，不用反复拼加号：

\`\`\`python
name = "甘雨"
age = 3000
print(f"{name}今年{age}岁了")
\`\`\`

大括号里还能直接写算式：

\`\`\`python
print(f"明年就{age + 1}岁啦")
\`\`\`

## 取长度

\`len()\` 能告诉你字符串有几个字：

\`\`\`python
print(len("hello"))   # 5
\`\`\``,
  starterCode: `name = "甘雨"
city = "璃月"
print(f"我叫{name}，来自{city}")
print(f"我的名字有{len(name)}个字")
print(name * 2)`,
  exercises: [
    "用 f-string 打印一句自我介绍，包含姓名和爱好两个变量。",
    "创建一个变量 word = 'Python'，打印它的长度。",
    "用乘法打印 5 遍你喜欢的一个表情符号。",
  ],
};
