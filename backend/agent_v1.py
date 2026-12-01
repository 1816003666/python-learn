import os
import json
from openai import OpenAI

# ---------- 配置（和 llm_v2 一样） ----------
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

if not API_KEY:
    print("❌ 还没填 API Key，去看 backend/.env")
    raise SystemExit

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

TODO_FILE = os.path.join(BASE_DIR, "todo.json")


# ---------- 数据读写（和 todo_v4 一样） ----------
def load_todos():
    if os.path.exists(TODO_FILE):
        with open(TODO_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []


def save_todos(todos):
    with open(TODO_FILE, "w", encoding="utf-8") as f:
        json.dump(todos, f, ensure_ascii=False, indent=2)


# ---------- 真正干活的函数 ----------
def add_todo(text):
    todos = load_todos()
    todos.append({"text": text, "done": False})
    save_todos(todos)
    return f"已添加待办：{text}"


def list_todos():
    todos = load_todos()
    if not todos:
        return "当前没有待办事项"
    lines = []
    for i, t in enumerate(todos, 1):
        mark = "✅" if t["done"] else "⬜"
        lines.append(f"{i}. {mark} {t['text']}")
    return "\n".join(lines)

def delete_todo(index):
    todos = load_todos()
    if index < 1 or index > len(todos):
        return "待办事项索引超出范围"
    todos.pop(index - 1)
    save_todos(todos)
    return f"已删除待办：{todos[index - 1]['text']}"

# 函数名 → 函数本体的映射表
FUNCTIONS = {
    "add_todo": add_todo,
    "list_todos": list_todos,
    "delete_todo": delete_todo,
}


# ---------- 告诉模型：你有哪些工具可用 ----------
tools = [
    {
        "type": "function",
        "function": {
            "name": "add_todo",
            "description": "添加一条新的待办事项",
            "parameters": {
                "type": "object",
                "properties": {
                    "text": {"type": "string", "description": "待办事项的内容"}
                },
                "required": ["text"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "list_todos",
            "description": "查看当前所有的待办事项",
            "parameters": {"type": "object", "properties": {}},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "delete_todo",
            "description": "删除指定索引的待办事项",
            "parameters": {
                "type": "object",
                "properties": {
                    "index": {"type": "integer", "description": "待办事项的索引"}
                },
                "required": ["index"],
            },
        },
    }
]

messages = [
    {
        "role": "system",
        "content": "你是待办助手。能用工具解决的事就用工具，不要凭空编造待办内容。回答简洁。",
    }
]

print(f"🤖 待办助手已启动（模型：{MODEL}），输入 退出 结束")
print("   试试说：帮我记一下明天交作业 / 我有哪些待办\n")

while True:
    user_input = input("你：").strip()
    if user_input == "退出":
        break

    messages.append({"role": "user", "content": user_input})

    # 第 1 次请求：模型可能直接回答，也可能要求调用工具
    response = client.chat.completions.create(
        model=MODEL, messages=messages, tools=tools
    )
    msg = response.choices[0].message

    if msg.tool_calls:
        # 把模型的「调用意图」原样存回历史，缺了它下一次请求会报错
        messages.append(msg.model_dump(exclude_none=True))

        for call in msg.tool_calls:
            name = call.function.name
            args = json.loads(call.function.arguments)
            print(f"   🔧 模型决定调用：{name} 参数：{args}")

            result = FUNCTIONS[name](**args)
            print(f"   ↳ 执行结果：{result}")

            messages.append(
                {
                    "role": "tool",
                    "tool_call_id": call.id,
                    "content": result,
                }
            )

        # 第 2 次请求：把执行结果交给模型，让它总结成一句人话
        response = client.chat.completions.create(
            model=MODEL, messages=messages, tools=tools
        )
        msg = response.choices[0].message

    reply = msg.content or "（模型没有返回文字）"
    print("AI：", reply)

    messages.append({"role": "assistant", "content": reply})
