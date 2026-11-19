from operator import index


todos = []

print("📋 我的待办 v2（直接输入=添加 | 数字=删除 | 看 | 退出）")
while True:
    cmd = input(">").strip()

    if cmd == "退出":
        print("再见")
        break
    elif cmd =="看":
        for i,t in enumerate(todos,1):
            print(f"{i}. {t}")
    elif cmd.isdigit():
        index = int(cmd) - 1
        if 0 <= index < len(todos):
            removed = todos.pop(index)
            print(f"删除成功:{removed}")
        else:
            print("删除失败,没有这个编号")
    else:
        todos.append(cmd)
        print(f"添加成功:{cmd}")