import re

# 为现有课程添加新字段的配置
configs = {
    "lesson02.ts": {"stage": 1, "difficulty": 1, "prerequisites": ["lesson-1"], "estimatedTime": 12, "keyPoints": ["变量用于存储数据", "变量名要有意义", "使用等号 = 赋值", "变量可以重复赋值"]},
    "lesson03.ts": {"stage": 1, "difficulty": 1, "prerequisites": ["lesson-1", "lesson-2"], "estimatedTime": 15, "keyPoints": ["加减乘除运算符 + - * /", "整数和浮点数的区别", "取余运算 %", "幂运算 **"]},
    "lesson04.ts": {"stage": 1, "difficulty": 1, "prerequisites": ["lesson-1", "lesson-2"], "estimatedTime": 15, "keyPoints": ["字符串用引号创建", "字符串拼接用 +", "f-string 格式化", "len() 获取长度"]},
    "lesson05.ts": {"stage": 1, "difficulty": 2, "prerequisites": ["lesson-1", "lesson-2", "lesson-3"], "estimatedTime": 18, "keyPoints": ["if 条件判断", "比较运算符 == != > <", "else 分支", "缩进很重要"]},
    "lesson06.ts": {"stage": 1, "difficulty": 2, "prerequisites": ["lesson-1", "lesson-2", "lesson-5"], "estimatedTime": 18, "keyPoints": ["列表用方括号 [] 创建", "索引从 0 开始", "append() 添加元素", "len() 获取长度"]},
    "lesson07.ts": {"stage": 1, "difficulty": 2, "prerequisites": ["lesson-5", "lesson-6"], "estimatedTime": 20, "keyPoints": ["for 循环遍历列表", "range() 生成数字序列", "循环体要缩进", "可以对每个元素操作"]},
    "lesson08.ts": {"stage": 1, "difficulty": 2, "prerequisites": ["lesson-5", "lesson-7"], "estimatedTime": 20, "keyPoints": ["while 条件循环", "避免无限循环", "更新循环条件", "break 跳出循环"]},
    "lesson09.ts": {"stage": 1, "difficulty": 3, "prerequisites": ["lesson-1", "lesson-7"], "estimatedTime": 25, "keyPoints": ["def 定义函数", "参数传递数据", "return 返回结果", "函数可以重复使用"]},
    "lesson10.ts": {"stage": 1, "difficulty": 3, "prerequisites": ["lesson-1", "lesson-9"], "estimatedTime": 30, "keyPoints": ["综合运用变量、运算、函数", "if/elif 多分支", "处理特殊情况", "函数设计思路"]},
}

for filename, config in configs.items():
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 检查是否已有 stage 字段
    if 'stage:' in content:
        print(f"{filename} already updated, skipping")
        continue
    
    # 构建新字段字符串
    prereqs = ', '.join([f'"{p}"' for p in config['prerequisites']])
    keypoints = ',\n    '.join([f'"{kp}"' for kp in config['keyPoints']])
    
    new_fields = f'''  stage: {config['stage']},
  difficulty: {config['difficulty']},
  prerequisites: [{prereqs}],
  estimatedTime: {config['estimatedTime']},
  keyPoints: [
    {keypoints},
  ],
'''
    
    # 在 summary 后插入新字段
    pattern = r'(  summary: [^\n]+\n)'
    replacement = r'\1' + new_fields
    content = re.sub(pattern, replacement, content, count=1)
    
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Updated {filename}")

print("All lessons updated!")
