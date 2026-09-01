import type { RunResult } from "../../pyodide/usePyodide";
import { friendlyError } from "../../pyodide/errors";

export function Console({
  result,
  status,
}: {
  result: RunResult | null;
  status: "idle" | "running" | "done" | "error";
}) {
  if (status === "idle" && !result) {
    return (
      <div className="console console--empty">
        <span className="console__hint">点击「运行代码」，结果会显示在这里 👇</span>
      </div>
    );
  }

  if (status === "running") {
    return (
      <div className="console console--running">
        <span className="spinner" aria-hidden="true" />
        <span>甘雨正在运行你的代码…</span>
      </div>
    );
  }

  const out = result?.stdout?.trim();
  const errOut = result?.stderr?.trim();
  const hasError = status === "error" && result?.error;

  return (
    <div className={`console ${hasError ? "console--error" : "console--done"}`}>
      <div className="console__bar">
        <span className="console__dot" />
        <span className="console__label">输出</span>
      </div>
      <pre className="console__body">
        {out ? out : null}
        {errOut ? (out ? "\n" : "") + errOut : null}
        {!out && !errOut ? "（没有输出，试试 print 点东西吧）" : null}
      </pre>

      {hasError && result && (
        <div className="console__friendly">
          <div className="console__friendly-title">
            {friendlyError(result.error ?? "").title}
          </div>
          <div className="console__friendly-hint">
            {friendlyError(result.error ?? "").hint}
          </div>
          <details className="console__raw">
            <summary>查看原始报错</summary>
            <pre>{result.error}</pre>
          </details>
        </div>
      )}
    </div>
  );
}
