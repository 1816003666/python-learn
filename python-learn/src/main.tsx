import ReactDOM from "react-dom/client";
import App from "./App";
import "./theme/tokens.css";
import "./theme/themes.css";
import "./styles/global.css";
import "./styles/components.css";
import { preloadPyodide } from "./pyodide/usePyodide";

// 预加载 Pyodide（在后台进行，不阻塞页面渲染）
preloadPyodide().catch((err) => {
  console.error("Pyodide 预加载失败:", err);
});

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
