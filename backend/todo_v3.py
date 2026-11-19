from operator import index
import os

FILE = "todo.txt"
todos = []

if os.path.exists(FILE):
    with open(FILE,"r",encoding="utf-8") as f:
        todos = f.read().splitlines()
def save():
    with open(FILE,"w",encoding="utf-8") as f:
        f.write("\n".join(todos))

print("📋 我的待办 v3（数据存在 todo.txt，关掉不丢）")
while True:
    cmd = input(">").strip()

    if cmd == "退出":
        print("再见")
        break
    elif cmd == "看":
        for i,t in enumerate(todos,1):
            print(f"{i}. {t}")
    elif cmd.isdigit():
        index = int(cmd) - 1
        if 0 <= index < len(todos):
            removed = todos.pop(index)
            save()
            print(f"删除成功:{removed}")
        else:
            print("删除失败,没有这个编号")
    else:
        todos.append(cmd)
        save()
        print(f"添加成功:{cmd}")
       