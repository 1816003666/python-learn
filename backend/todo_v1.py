import cmd


todos = []

print("📋 我的待办（输入 添加/看/退出）")
while True:
    cmd = input(">").strip()

    if cmd == "退出":
        print("再见")
        break
    elif cmd =="看":
        for i,t in enumerate(todos,1):
            print(f"{i}. {t}")
    else:
        todos.append(cmd)
        print(f"添加成功:{cmd}")
