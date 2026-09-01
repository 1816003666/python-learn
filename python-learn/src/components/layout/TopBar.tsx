import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "../../hooks/useAuth";
import { LoginModal } from "../ui/LoginModal";

export function TopBar() {
  const { isLoggedIn, username, logout, supabaseReady, migrating, migrationInfo } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      <header className="topbar">
        <div className="container topbar__inner">
          <Link to="/" className="brand" aria-label="甘雨学 Python 首页">
            <span className="brand__mark" aria-hidden="true">
              🐍
            </span>
            <span className="brand__name">
              甘雨学<span className="brand__accent">Python</span>
            </span>
          </Link>

          <nav className="topbar__nav">
            <NavLink to="/" end className="navlink">
              首页
            </NavLink>
            <NavLink to="/learn" className="navlink">
              课程
            </NavLink>
            <NavLink to="/sandbox" className="navlink">
              自由练习
            </NavLink>
          </nav>

          <div className="topbar__actions">
            {!supabaseReady && (
              <span className="topbar__hint" title="未配置 Supabase，进度只保存在本地">
                ☁️ 未配置
              </span>
            )}
            {migrating && (
              <span className="topbar__hint" title="正在把本地数据迁移到云端">
                ⏳ 同步中…
              </span>
            )}
            {migrationInfo && (
              <span
                className="topbar__hint"
                title={`已迁移：${migrationInfo.lessons} 节课 / ${migrationInfo.notes} 条笔记 / ${migrationInfo.goals} 个目标`}
              >
                ☁️ 已同步
              </span>
            )}
            {isLoggedIn ? (
              <div className="user-menu">
                <span className="user-name">👤 {username}</span>
                <button className="btn-logout" onClick={logout}>
                  退出
                </button>
              </div>
            ) : (
              <button
                className="btn-login"
                onClick={() => setIsLoginModalOpen(true)}
                disabled={!supabaseReady}
              >
                登录
              </button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
}
