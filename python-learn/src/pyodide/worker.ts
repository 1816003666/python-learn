/* Pyodide Web Worker：在浏览器里运行 Python（WebAssembly）
   运行时从 CDN 加载，避免把 wasm 打进包里，保持纯静态、零安装。 */
const INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";

let initPromise: Promise<any> | null = null;
let stdinQueue: string[] = [];

const post = (msg: unknown) => (self as any).postMessage(msg);

async function getPyodide() {
  if (!initPromise) {
    initPromise = (async () => {
      const mod = await import(
        /* @vite-ignore */ "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.mjs"
      );
      const py = await mod.loadPyodide({ indexURL: INDEX_URL });
      py.setStdout({ batched: (s: string) => post({ type: "stdout", data: s }) });
      py.setStderr({ batched: (s: string) => post({ type: "stderr", data: s }) });
      return py;
    })();
  }
  return initPromise;
}

self.onmessage = async (e: MessageEvent) => {
  const msg = e.data;

  if (msg.type === "init") {
    try {
      await getPyodide();
      post({ type: "ready" });
    } catch (err) {
      post({ type: "init-error", error: String(err) });
    }
    return;
  }

  if (msg.type === "run") {
    const { id, code, stdin } = msg;
    try {
      const py = await getPyodide();
      stdinQueue = (stdin || "").split("\n");
      py.setStdin({ stdin: () => stdinQueue.shift() ?? "" });

      const result = await py.runPythonAsync(code);
      post({
        type: "result",
        id,
        result: result === undefined ? null : String(result),
      });
    } catch (err: unknown) {
      post({
        type: "error",
        id,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }
};
