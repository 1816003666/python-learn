import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./theme/ThemeProvider";
import { TopBar } from "./components/layout/TopBar";
import { Home } from "./pages/Home";
import { LessonList } from "./pages/LessonList";
import { Lesson } from "./pages/Lesson";
import { Sandbox } from "./pages/Sandbox";
import { PyodideLoadingIndicator } from "./components/ui/PyodideLoadingIndicator";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <TopBar />
        <PyodideLoadingIndicator />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<LessonList />} />
            <Route path="/learn/:id" element={<Lesson />} />
            <Route path="/sandbox" element={<Sandbox />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <div className="container">
            甘雨学 Python · 一个零基础也能上手的 Python 学习小站 · 代码在你的浏览器里运行
          </div>
        </footer>
      </BrowserRouter>
    </ThemeProvider>
  );
}
