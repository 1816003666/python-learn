import { useCallback, useEffect, useState } from "react";

export interface RunResult {
  stdout: string;
  stderr: string;
  error: string | null;
  result: string | null;
}

export type PyStatus = "loading" | "ready" | "error";

// 全局共享状态
let globalPyodideWorker: Worker | null = null;
let globalStatus: PyStatus = "loading";
let globalInitPromise: Promise<void> | null = null;
let globalBuffer: { stdout: string; stderr: string } = { stdout: "", stderr: "" };
let globalPending: Record<number, (r: RunResult) => void> = {};
let globalIdCounter = 0;
let statusListeners: Array<(status: PyStatus) => void> = [];

// 通知所有监听器状态变化
function notifyStatusChange(status: PyStatus) {
  globalStatus = status;
  statusListeners.forEach((listener) => listener(status));
}

// 初始化全局 Worker
function initGlobalWorker(): Promise<void> {
  if (globalInitPromise) {
    return globalInitPromise;
  }

  globalInitPromise = new Promise((resolve, reject) => {
    if (globalPyodideWorker) {
      resolve();
      return;
    }

    const worker = new Worker(new URL("./worker.ts", import.meta.url), {
      type: "module",
    });
    globalPyodideWorker = worker;

    worker.onmessage = (e: MessageEvent) => {
      const m = e.data;
      if (m.type === "stdout") {
        globalBuffer.stdout += m.data + "\n";
      } else if (m.type === "stderr") {
        globalBuffer.stderr += m.data + "\n";
      } else if (m.type === "ready") {
        notifyStatusChange("ready");
        resolve();
      } else if (m.type === "init-error") {
        notifyStatusChange("error");
        reject(new Error(m.error));
      } else if (m.type === "result" || m.type === "error") {
        const res: RunResult = {
          stdout: globalBuffer.stdout,
          stderr: globalBuffer.stderr,
          error: m.type === "error" ? m.error : null,
          result: m.result ?? null,
        };
        globalBuffer = { stdout: "", stderr: "" };
        globalPending[m.id]?.(res);
        delete globalPending[m.id];
      }
    };

    notifyStatusChange("loading");
    worker.postMessage({ type: "init" });
  });

  return globalInitPromise;
}

// 预加载 Pyodide（在应用启动时调用）
export function preloadPyodide() {
  return initGlobalWorker();
}

export function usePyodide() {
  const [status, setStatus] = useState<PyStatus>(globalStatus);

  useEffect(() => {
    // 注册状态监听器
    const listener = (newStatus: PyStatus) => {
      setStatus(newStatus);
    };
    statusListeners.push(listener);

    // 如果全局 worker 未初始化，初始化它
    if (!globalPyodideWorker) {
      initGlobalWorker().catch((err) => {
        console.error("Pyodide 初始化失败:", err);
      });
    }

    return () => {
      // 移除监听器
      statusListeners = statusListeners.filter((l) => l !== listener);
    };
  }, []);

  const run = useCallback(
    (code: string, stdin = ""): Promise<RunResult> =>
      new Promise((resolve) => {
        const id = ++globalIdCounter;
        globalPending[id] = resolve;
        globalBuffer = { stdout: "", stderr: "" };
        globalPyodideWorker?.postMessage({ type: "run", id, code, stdin });
      }),
    [],
  );

  return { status, run };
}
