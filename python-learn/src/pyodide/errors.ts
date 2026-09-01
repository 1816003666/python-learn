/* 把 Python 报错映射为零基础用户能懂的中文提示 */
export interface FriendlyError {
  title: string;
  hint: string;
}

export function friendlyError(raw: string): FriendlyError {
  const text = raw || "";
  // 提取异常类型，例如 NameError: ...
  const m = text.match(/(\w+Error|KeyboardInterrupt|SyntaxError):\s*(.*)/);
  const type = m?.[1] ?? "";
  const detail = (m?.[2] ?? "").trim();

  switch (type) {
    case "NameError":
      return {
        title: "这个变量还没出生哦 🐣",
        hint: "报错说找不到一个名字（比如 `print(x)` 但 x 还没赋值）。检查一下是不是拼写错了，或者忘了先给它一个值。",
      };
    case "SyntaxError":
      return {
        title: "代码写法有点小问题 🔧",
        hint: "Python 没看懂这一行。常见原因：少了冒号 `:`、括号没成对、字符串引号没闭合。看看报错指向的那一行。",
      };
    case "IndentationError":
    case "TabError":
      return {
        title: "缩进不对齐 📐",
        hint: "Python 靠缩进（每行前面的空格）来分块。同一层的代码空格数要一致，别把空格和 Tab 混用。",
      };
    case "TypeError":
      return {
        title: "类型搭不上 🧩",
        hint: "通常是把不兼容的东西放在一起了，比如 `\"年龄\" + 18`。文字要用引号，数字直接写；想拼接就用 f-string 或 str()。",
      };
    case "ZeroDivisionError":
      return {
        title: "不能除以 0 呀 ➗",
        hint: "数学里没有“除以零”。检查一下除数，确保它不是 0。",
      };
    case "ValueError":
      return {
        title: "值的格式不对 ⚠️",
        hint: "比如用 `int(\"abc\")` 把文字转成数字会失败。确认你给的值确实是这种类型能接受的。",
      };
    case "IndexError":
      return {
        title: "下标越界了 📍",
        hint: "列表的编号从 0 开始，而且不能超过长度。比如长度为 3 的列表，最大编号是 2。",
      };
    case "KeyError":
      return {
        title: "找不到这个键 🔑",
        hint: "你访问的字典键不存在。先用 `in` 检查一下键在不在，或用 `get()` 取默认值。",
      };
    case "AttributeError":
      return {
        title: "这个东西没有这个功能 🚫",
        hint: "你调用的方法/属性在这个对象上不存在。确认对象类型，以及方法名有没有拼错。",
      };
    default:
      return {
        title: "运行出错了 🤔",
        hint: detail
          ? `Python 说：${detail}`
          : "看看下方的原始提示，通常最后一行会告诉我们问题出在哪。",
      };
  }
}
