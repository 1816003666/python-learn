import type { Lesson } from "./types";

export const lesson01: Lesson = {
  id: "lesson-1",
  title: "你好，Python",
  summary: "写出你的第一行 Python：用 print 让电脑开口说话。",
  stage: 1,
  difficulty: 1,
  prerequisites: [],
  estimatedTime: 10,
  keyPoints: [
    "print() 函数用于输出内容",
    "文字需要用引号包起来",
    "Python 使用英文括号和引号",
    "print 可以连续使用多次",
  ],
  explanation: `## 让电脑开口说话

欢迎来到 Python 的世界！🎉

在 Python 里，想让屏幕显示一段文字，只要用 \`print()\` 把内容写在括号里就行。括号里的文字要用**英文引号**包起来。

\`\`\`python
print("你好，世界")
\`\`\`

> 小提醒：Python 只认**英文**的括号 \`()\` 和引号 \`""\`，中文的（）“”会报错哦。

## 试试打印多行

\`print\` 可以连续写很多次，每次都会换一行：

\`\`\`python
print("第一行")
print("第二行")
print("第三行")
\`\`\`

## 打印数字

引号里的东西是"文字"，不加引号的数字会直接被算出来或原样显示：

\`\`\`python
print(1 + 1)        # 显示 2
print("1 + 1")      # 显示文字 1 + 1
\`\`\`

把左边编辑器的代码改成你想说的话，点「运行代码」看看效果吧！`,
  starterCode: `print("你好，我是甘雨 👋")
print("今天我学会了用 Python 说话！")`,
  exercises: [
    "把括号里的文字改成你自己的名字，比如 print(\"我是小明\")。",
    "再写一行 print，打印一句你想对 Python 说的话。",
    "试试 print(2 + 3)，看看屏幕上出现的是什么。",
  ],
};
