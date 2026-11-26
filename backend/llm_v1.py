# 今天的任务：模拟一次「AI 对话」
# 这个脚本不联网、不要 API Key，但 messages 的结构和真正的 LLM 调用一模一样

messages = [
    {"role": "system", "content": "你是一个只会说反话的助手"},
]

def fake_ai(messages):
    """假的 AI：不管问什么，都按固定规则回一句"""
    last_user_msg = messages[-1]["content"]
    return f"我收到了你说的：「{last_user_msg}」"


print("🤖 假 AI 已启动（输入 退出 结束）")

while True:
    user_input = input("你：").strip()

    if user_input == "退出":
        break

    # 第 1 步：把用户说的话存进 messages
    messages.append({"role": "user", "content": user_input})

    # 第 2 步：调用「AI」（今天是假的）
    reply = fake_ai(messages)
    print("AI：", reply)

    # 第 3 步：把 AI 的回答也存进 messages
    messages.append({"role": "assistant", "content": reply})

print("\n=== 完整对话记录 ===")
for m in messages:
    print(m)
