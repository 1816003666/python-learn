import { usePyodide } from "../../pyodide/usePyodide";

export function PyodideLoadingIndicator() {
  const { status } = usePyodide();

  if (status === "ready") {
    return null;
  }

  if (status === "error") {
    return (
      <div className="pyodide-indicator pyodide-indicator--error">
        <span className="pyodide-indicator__icon">✗</span>
        <span className="pyodide-indicator__text">Python 环境加载失败</span>
      </div>
    );
  }

  return (
    <div className="pyodide-indicator pyodide-indicator--loading">
      <span className="pyodide-indicator__spinner" />
      <span className="pyodide-indicator__text">正在加载 Python 环境...</span>
    </div>
  );
}
