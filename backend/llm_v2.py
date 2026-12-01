import os
import json
from openai import OpenAI

# ---------- 第 1 步：从 .env 读取配置 ----------
def load_env(path):
    cfg = {}
    if not os.path.exists(path):
        return cfg
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            cfg[key.strip()] = value.strip()
    return cfg


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
cfg = load_env(os.path.join(BASE_DIR, ".env"))

API_KEY = cfg.get("API_KEY", "")
BASE_URL = cfg.get("BASE_URL", "https://api.deepseek.com")
MODEL = cfg.get("MODEL", "deepseek-chat")
# 人设：.env 里没写就用默认值
SYSTEM_PROMPT = cfg.get("SYSTEM_PROMPT", "你是一个简洁的助手，每次回答不超过两句话")

if not API_KEY:
    print("❌ 还没填 API Key")
    print("   打开 backend/.env，在 API_KEY= 后面填上你的 Key，再运行这个文件")
    raise SystemExit

# ---------- 第 2 步：创建客户端 ----------
client = OpenAI(api_key=API_KEY, base_url=BASE_URL)
#----数据函数————————
TODO_FILE = os.path.join(BASE_DIR,"todo.json")

def load_todos():
    if os.path.exists(TODO_FILE):
        with open(TODO_FILE,"r",encoding="utf-8") as f:
           return json.load(f)
    return []

def list_todos():
    todos = load_todos()
    if not todos:
        return "当前没有待办事项"
    lines = []
    for i,t in enumerate(todos,1):
        mark = "✅" if t["done"] else "❌"
        lines.append(f"{i} {mark} {t['text']}")
    return "\n".join(lines)

# ---------- 第 3 步：多轮对话 ----------
messages = [
    {"role": "system", "content": SYSTEM_PROMPT},
]

tools = [
    {
        "type": "function",
        "function":{
            "name":"list_todos",
            "description":"查看当前所有的待办事项",
            "parameters": {"type": "object", "properties": {}},
        }
    }
]

print(f"🤖 已连接（模型：{MODEL}），输入 退出 结束")

while True:
    user_input = input("你：").strip()
    if user_input == "退出":
        break

    messages.append({"role": "user", "content": user_input})

    response = client.chat.completions.create(
        model=MODEL,
        messages=messages,
        tools=tools,
    )

    msg = response.choices[0].message
    print("--- 模型返回的 tool_calls ---")
    print(msg.tool_calls)
    if msg.tool_calls:
        for call in msg.tool_calls:
            print("它想调用：", call.function.name)
            print("参数是：", call.function.arguments)

            result = list_todos()
            print("我执行后拿到：")
            print(result)
    print("--- 模型返回的 content ---")
    print(msg.content)

        # 模型要求调工具 → 执行后要把工单 + 结果一起存回历史
    if msg.tool_calls:
        messages.append(msg.model_dump(exclude_none=True))

        for call in msg.tool_calls:
            messages.append({
                "role": "tool",
                "tool_call_id": call.id,
                "content": list_todos(),
            })

        # 第 2 次请求：结果都交回去了，让模型给人话总结
        response = client.chat.completions.create(
            model=MODEL, messages=messages, tools=tools
        )
        msg = response.choices[0].message

    print("AI：", msg.content or "（模型没返回文字）")
    messages.append({"role": "assistant", "content": msg.content or ""})
