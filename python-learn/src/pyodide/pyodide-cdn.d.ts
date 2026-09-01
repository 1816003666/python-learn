/* 声明 Pyodide 的 CDN ESM 模块，使 TS 在动态 import 时不报“找不到模块”。
   Vite 用 @vite-ignore 不会去打包它，运行时由浏览器直接从 CDN 加载。 */
declare module "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.mjs" {
  export function loadPyodide(opts: { indexURL: string }): Promise<any>;
}
