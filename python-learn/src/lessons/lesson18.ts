import type { Lesson } from "./types";

export const lesson18: Lesson = {
  id: "lesson-18",
  title: "综合项目：猜数字游戏",
  summary: "做一个完整的交互式小游戏，巩固第二阶段的知识。",
  stage: 2,
  difficulty: 3,
  prerequisites: ["lesson-8", "lesson-15", "lesson-16"],
  estimatedTime: 30,
  keyPoints: [
    "综合运用循环、条件、函数",
    "用户输入处理",
    "游戏逻辑设计",
    "随机数生成",
    "代码组织和注释",
  ],
  explanation: `## 猜数字游戏：你的第一个完整游戏 🎮

这个项目将把第二阶段学到的知识全部用上，做一个真正的交互式游戏！

## 游戏规则

1. 电脑随机生成一个 1-100 的数字
2. 玩家有 7 次机会猜这个数字
3. 每次猜完后，电脑会提示"太大了"或"太小了"
4. 猜对了就获胜，用完次数就失败

## 游戏设计思路

\`\`\`python
1. 生成随机数
2. 初始化猜测次数
3. 循环直到猜对或次数用完：
   - 获取玩家输入
   - 判断是否合法
   - 比较大小并提示
   - 减少剩余次数
4. 显示游戏结果
\`\`\`

## 进阶功能（选做）

- **难度选择**：简单（10次机会）、普通（7次）、困难（5次）
- **计分系统**：根据剩余次数计算分数
- **排行榜**：记录最高分
- **提示功能**：可以花一次猜测机会换取提示
- **多次游戏**：询问是否再玩一次

## 代码结构

\`\`\`python
import random

def play_game():
    # 游戏主逻辑
    pass

def show_welcome():
    # 显示欢迎信息
    pass

def get_guess():
    # 获取并验证玩家输入
    pass

def show_result(won, attempts, secret):
    # 显示游戏结果
    pass

# 主程序
if __name__ == "__main__":
    play_game()
\`\`\`

## 关键知识点应用

- **while 循环**：游戏主循环
- **break**：猜对或次数用完时退出
- **if/elif**：判断大小并提示
- **函数**：组织代码结构
- **异常处理**：处理非法输入
- **随机数**：random.randint()

## 扩展挑战

完成基础版本后，试试这些挑战：

1. **限制输入范围**：只接受 1-100 的数字
2. **显示历史猜测**：告诉玩家之前猜过的数字
3. **智能提示**：根据猜测历史给出更精确的提示
4. **多人对战**：两个人轮流猜，看谁先猜中

右边的代码是一个基础版本，试试运行它，然后添加你想要的功能！`,
  starterCode: `import random

def play_game():
    print("=== 猜数字游戏 ===")
    print("我想了一个 1-100 的数字，你有 7 次机会猜中它！")
    
    # 生成随机数
    secret = random.randint(1, 100)
    max_attempts = 7
    attempts = 0
    
    # 游戏主循环
    while attempts < max_attempts:
        # 获取玩家输入
        guess = int(input(f"\\n第 {attempts + 1} 次猜测（剩余 {max_attempts - attempts} 次）: "))
        attempts += 1
        
        # 判断结果
        if guess == secret:
            print(f"🎉 恭喜你！用了 {attempts} 次猜对了！")
            print(f"得分: {(max_attempts - attempts + 1) * 10}")
            break
        elif guess < secret:
            print("太小了！")
        else:
            print("太大了！")
        
        # 用完次数
        if attempts == max_attempts:
            print(f"\\n😅 游戏结束！正确答案是 {secret}")

# 开始游戏
play_game()`,
  exercises: [
    "运行游戏，试着猜中数字",
    "添加难度选择功能（简单/普通/困难）",
    "添加'再玩一次'功能，询问玩家是否继续",
    "添加计分系统和最高分记录",
  ],
};
