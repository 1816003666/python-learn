// 用户认证 —— 基于 Supabase Auth
// 前端用 "用户名 + 密码"，内部映射为 Supabase email：
//   <sanitized-username>@pzh-python-learn.com
// 注意：必须用合法 TLD（不能是 .local / .test / .example 等保留域），
// GoTrue 会对 email 做 RFC 5321 sanity check。
// 项目根目录的 supabase/schema.sql 已经建好 profiles / lesson_completions / user_stats。

import { supabase, isSupabaseConfigured } from "./supabase";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  createdAt: number;
  lastLoginAt: number;
}

// 用一个固定的内部域名把 username 转换成合法 email。
// 必须是 IANA 注册过 TLD 的真域名（pzh-python-learn.com）。
// username 规则：2-20 字符，字母/数字/下划线/中文/连字符
const EMAIL_DOMAIN = "pzh-python-learn.com";

function sanitizeUsernameForEmail(username: string): string {
  // Supabase email 限制：小写字母、数字、@符号前后；这里只允许 [a-z0-9._-]
  // 其它字符（如中文）做占位降级：保留原字符的 unicode-safe 形式
  // 实际上 Supabase email 允许大部分字符，我们做最简化处理
  const trimmed = username.trim().toLowerCase();
  // 把空白和不合规字符替换为 _
  return trimmed.replace(/[^a-z0-9._-]/g, "_");
}

function usernameToEmail(username: string): string {
  return `${sanitizeUsernameForEmail(username)}@${EMAIL_DOMAIN}`;
}

function emailToUsername(email: string): string {
  const at = email.lastIndexOf("@");
  if (at < 0) return email;
  const local = email.slice(0, at);
  // 反向：把 _ 还原为可读（近似）；这里直接用 sanitizeUsernameForEmail 的逆，
  // 但逆不可逆。我们改用 profile.username 作为权威显示名。
  return local;
}

// ============================================================
// 验证
// ============================================================
function validateUsername(username: string): string | null {
  if (!username.trim()) return "请输入用户名";
  if (username.trim().length < 2) return "用户名至少需要 2 个字符";
  if (username.trim().length > 20) return "用户名最多 20 个字符";
  return null;
}

function validatePassword(password: string): string | null {
  if (!password) return "请输入密码";
  if (password.length < 6) return "密码至少需要 6 个字符";
  if (password.length > 50) return "密码最多 50 个字符";
  return null;
}

// ============================================================
// 注册
// ============================================================
export async function registerUser(
  username: string,
  password: string,
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured() || !supabase) {
    return { success: false, error: "云端服务未配置，请联系管理员查看 SETUP.md" };
  }

  const uErr = validateUsername(username);
  if (uErr) return { success: false, error: uErr };

  const pErr = validatePassword(password);
  if (pErr) return { success: false, error: pErr };

  const email = usernameToEmail(username);

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // 把 username 存到 raw_user_meta_data，触发器会读它建 profiles.username
      data: { username: username.trim() },
      // 关掉邮箱验证后这步是冗余的，但保留显式跳过
      emailRedirectTo: window.location.origin,
    },
  });

  if (error) {
    // Supabase 常见错误：email 已存在
    if (/already registered|already been registered|user already/i.test(error.message)) {
      return { success: false, error: "该用户名已被注册" };
    }
    return { success: false, error: error.message };
  }

  // 关闭邮箱验证后，signUp 应当立即返回 session；如果没有（项目设置变了），
  // 让用户去登录。
  if (!data.session) {
    return {
      success: false,
      error: "注册成功但未自动登录，请检查 Supabase 是否关闭了邮箱验证",
    };
  }

  return { success: true };
}

// ============================================================
// 登录
// ============================================================
export async function loginUser(
  username: string,
  password: string,
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured() || !supabase) {
    return { success: false, error: "云端服务未配置，请联系管理员查看 SETUP.md" };
  }

  if (!username.trim()) return { success: false, error: "请输入用户名" };
  if (!password) return { success: false, error: "请输入密码" };

  const email = usernameToEmail(username);

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (/invalid login credentials/i.test(error.message)) {
      return { success: false, error: "用户名或密码错误" };
    }
    if (/email not confirmed/i.test(error.message)) {
      return {
        success: false,
        error: "账号未完成邮箱验证，请联系管理员关闭 Supabase 邮箱验证",
      };
    }
    return { success: false, error: error.message };
  }

  if (!data.session || !data.user) {
    return { success: false, error: "登录失败：未返回会话" };
  }

  // 异步更新 last_login_at（不阻塞登录返回）
  void supabase
    .from("profiles")
    .update({ last_login_at: new Date().toISOString() })
    .eq("id", data.user.id);

  return { success: true };
}

// ============================================================
// 登出
// ============================================================
export async function logoutUser(): Promise<{ success: boolean; error?: string }> {
  if (!supabase) return { success: true };
  const { error } = await supabase.auth.signOut();
  if (error) return { success: false, error: error.message };
  return { success: true };
}

// ============================================================
// 当前用户
// ============================================================
export async function getCurrentAuthUser(): Promise<AuthUser | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  // 拉取 profile 拿到 username
  const { data: profile } = await supabase
    .from("profiles")
    .select("username, created_at, last_login_at")
    .eq("id", data.user.id)
    .maybeSingle();

  return {
    id: data.user.id,
    username: profile?.username ?? emailToUsername(data.user.email ?? ""),
    email: data.user.email ?? "",
    createdAt: profile?.created_at ? Date.parse(profile.created_at) : Date.now(),
    lastLoginAt: profile?.last_login_at ? Date.parse(profile.last_login_at) : Date.now(),
  };
}

// ============================================================
// 改密码（可选，未在本期 UI 暴露，保留供未来用）
// ============================================================
export async function changePassword(
  oldPassword: string,
  newPassword: string,
): Promise<{ success: boolean; error?: string }> {
  if (!supabase) return { success: false, error: "云端服务未配置" };
  const npErr = validatePassword(newPassword);
  if (npErr) return { success: false, error: npErr };

  const { data, error: userErr } = await supabase.auth.getUser();
  if (userErr || !data.user || !data.user.email) {
    return { success: false, error: "未登录" };
  }

  // 先用旧密码 reauth
  const { error: reauthErr } = await supabase.auth.signInWithPassword({
    email: data.user.email,
    password: oldPassword,
  });
  if (reauthErr) {
    return { success: false, error: "当前密码错误" };
  }

  const { error: updateErr } = await supabase.auth.updateUser({ password: newPassword });
  if (updateErr) return { success: false, error: updateErr.message };
  return { success: true };
}

// ============================================================
// 兼容老 API —— 保留 userExists 给迁移时使用
// ============================================================
export function userExists(_username: string): boolean {
  // 已迁移到 Supabase，本地不再维护 user 索引；
  // 存在性由 auth + profiles 联合保证
  return false;
}
