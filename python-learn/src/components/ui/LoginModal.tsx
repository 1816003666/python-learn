import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const { login, register, supabaseReady } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!supabaseReady) {
      setError("云端服务未配置，请联系管理员查看 SETUP.md");
      setIsLoading(false);
      return;
    }

    try {
      if (mode === "register") {
        // 注册模式
        if (password !== confirmPassword) {
          setError("两次输入的密码不一致");
          setIsLoading(false);
          return;
        }

        const result = await register(username, password);
        if (result.success) {
          setUsername("");
          setPassword("");
          setConfirmPassword("");
          onClose();
        } else {
          setError(result.error || "注册失败");
        }
      } else {
        // 登录模式
        const result = await login(username, password);
        if (result.success) {
          setUsername("");
          setPassword("");
          onClose();
        } else {
          setError(result.error || "登录失败");
        }
      }
    } catch (err) {
      setError("操作失败，请重试");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const switchMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setError("");
    setPassword("");
    setConfirmPassword("");
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">
            {mode === "login" ? "欢迎回来" : "创建账号"}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="关闭">
            ✕
          </button>
        </div>

        <p className="modal-subtitle">
          {mode === "login"
            ? "登录后继续你的 Python 学习之旅"
            : "注册账号，开始你的 Python 学习之旅"}
        </p>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              用户名
            </label>
            <input
              id="username"
              type="text"
              className="form-input"
              placeholder="请输入用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              密码
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder={
                mode === "login" ? "请输入密码" : "请输入密码（至少 6 个字符）"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {mode === "register" && (
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                确认密码
              </label>
              <input
                id="confirmPassword"
                type="password"
                className="form-input"
                placeholder="请再次输入密码"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          )}

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="modal-submit" disabled={isLoading}>
            {isLoading
              ? "处理中..."
              : mode === "login"
                ? "登录"
                : "注册并登录"}
          </button>
        </form>

        <div className="modal-switch">
          <button
            type="button"
            className="modal-switch-btn"
            onClick={switchMode}
            disabled={isLoading}
          >
            {mode === "login"
              ? "还没有账号？点击注册"
              : "已有账号？点击登录"}
          </button>
        </div>

        <div className="modal-note">
          <p>
            <strong>提示：</strong>
          </p>
          <ul>
            <li>账号与学习进度同步到 Supabase 云端</li>
            <li>支持多设备登录，登录后自动加载你的学习记录</li>
            <li>每个用户都有独立的学习进度</li>
            <li>如果浏览器里之前有 localStorage 旧数据，登录时会自动迁移到云端</li>
            <li>未配置云端时仍可匿名使用，进度只保存在本地</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
