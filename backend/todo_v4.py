import os,json

FILE = "todo.json"
todos = []

if os.path.exists(FILE):
    with open(FILE,"r",encoding="utf-8") as f:
        todos = json.load(f)

def save():
    with open(FILE,"w",encoding="utf-8") as f:
        json.dump(todos,f,ensure_ascii=False,indent=2)

print("📋 v4：文字=添加 | 数字=切换完成 | d数字=删除 | 看 | 退出")
while True:
    cmd = input(">").strip()

    if cmd == "退出":
        print("再见")
        break
    elif cmd == "看":
        for i,t in enumerate(todos,1):
            mark = "✅" if t["done"] else "❌"
            print(f"{i}. {mark}{t['text']}")
    elif cmd.startswith("d") and cmd[1:].isdigit():
        index = int(cmd)-1
        if 0 <= index < len(todos):