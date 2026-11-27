import os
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

# ---------- 第 3 步：多轮对话 ----------
messages = [
    {"role": "system", "content": SYSTEM_PROMPT},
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
    )

    reply = response.choices[0].message.content
    print("AI：", reply)

    messages.append({"role": "assistant", "content": reply})
