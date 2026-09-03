// 用户认证 —— 基于 Supabase Auth
// 前端用 "用户名 + 密码"，内部映射为 Supabase email：
//   <sanitized-username>@gmail.com
// 注：必须用 GoTrue 邮箱可达性校验放行的真实公共域名。Supabase 免费版
// 默认会对 email 域名做 DNS 可达性检查（即使关了 Confirm email）。
// 之前用的 .local / .app / 私有 .com 都会被拒，gmail / outlook / qq 等
// 主流公共域名是稳的。我们**不会真的发邮件**（Confirm email 已关），
// 这个 email 只用来过 GoTrue 的格式校验 + 唯一性约束。
// 真正的用户名/档案存在 profiles.username 字段。
// 项目根目录的 supabase/schema.sql 已经建好 profiles / lesson_completions / user_stats。

import { supabase, isSupabaseConfigured } from "./supabase";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  createdAt: number;
  lastLoginAt: number;
}

// 用一个 GoTrue 邮箱校验放行的公共域名把 username 转换成合法 email。
// 实际不会真发邮件（Confirm email 关闭），但必须通过 GoTrue 的
// 域名 DNS / 可达性校验。
const EMAIL_DOMAIN = "gmail.com";

function sanitizeUsernameForEmail(username: string): string {
  // 把 username 拼成 email 的 local part，必须满足 GoTrue 的格式要求：
  //   - 小写字母 a-z
  //   - 数字 0-9
  //   - 特殊字符：._%+-（但**不能**含连续的 .com/.io 等"看起来像域名"的子串，
  //     会被 GoTrue 误判为多邮箱）
  // 最稳的做法是**只保留** [a-z0-9]，其它一切（含 . _ - 中文 空白）都变 _
  // 然后再把连续的 _ 压成单个 _，避免产生 ".."
  // 这样 "1816003666_qq.com" → "1816003666_qq_com" → 拼成 "1816003666_qq_com@gmail.com" 合法
  const cleaned = username
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  return cleaned;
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

  // 关闭邮箱验证后，signUp 应当立即返回 session；
  // 但新项目偶发：注册写入成功但 GoTrue 没生成 session。
  // 这种情况下立即用相同账号 signIn 来拿 session，比让用户重新走登录流程更顺。
  if (!data.session) {
    const { data: signInData, error: signInErr } =
      await supabase.auth.signInWithPassword({ email, password });
    if (signInErr || !signInData.session) {
      return {
        success: false,
        error:
          "注册成功但未自动登录（请检查 Supabase 是否关闭了邮箱验证）。错误：" +
          (signInErr?.message ?? "无 session"),
      };
    }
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
