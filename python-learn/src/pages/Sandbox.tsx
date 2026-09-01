import { useState } from "react";
import { CodeEditor } from "../components/editor/CodeEditor";
import { RunButton } from "../components/editor/RunButton";
import { Console } from "../components/editor/Console";
import { Button } from "../components/ui/Button";
import { usePyodide, type RunResult } from "../pyodide/usePyodide";

type RunStatus = "idle" | "running" | "done" | "error";

const DEFAULT = `# 自由练习区：想写什么就写什么 🛠️
# 改完代码，点「运行代码」看看结果

name = "世界"
for i in range(3):
    print(f"你好，{name}！第 {i + 1} 次打招呼")
`;

export function Sandbox() {
  const { status: pyStatus, run } = usePyodide();
  const [code, setCode] = useState(DEFAULT);
  const [runStatus, setRunStatus] = useState<RunStatus>("idle");
  const [result, setResult] = useState<RunResult | null>(null);

  const handleRun = async () => {
    setRunStatus("running");
    const res = await run(code);
    setResult(res);
    setRunStatus(res.error ? "error" : "done");
  };

  return (
    <div className="container sandbox">
      <header className="sandbox__head">
        <h1>自由练习</h1>
        <p>
          没有题目、没有对错，随便写、随便试。这里是你的 Python 游乐场。
        </p>
      </header>

      <div className="sandbox__bar">
        {pyStatus === "loading" && (
          <span className="play__loading">正在加载 Python 环境…</span>
        )}
        {pyStatus === "error" && (
          <span className="play__loading play__loading--err">
            Python 环境加载失败，请检查网络后刷新
          </span>
        )}
        <Button
          variant="ghost"
          onClick={() => {
            setCode(DEFAULT);
            setResult(null);
            setRunStatus("idle");
          }}
        >
          重置示例
        </Button>
      </div>

      <CodeEditor value={code} onChange={setCode} />
      <div className="play__actions">
        <RunButton
          onRun={handleRun}
          running={runStatus === "running"}
          disabled={pyStatus !== "ready"}
        />
      </div>
      <Console result={result} status={runStatus} />
    </div>
  );
}
