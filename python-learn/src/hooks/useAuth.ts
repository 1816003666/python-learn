// Auth Hook —— 监听 Supabase Auth 状态变化
// - 登录后：loadCloudProgress → 触发迁移 → 刷新页面让所有组件拿到新 cache
// - 登出后：enterLocalMode → 刷新页面回到游客
// - 状态查询同步进行（onAuthStateChange 立即触发 + getSession 兜底）

import { useEffect, useState } from "react";
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentAuthUser,
  type AuthUser,
} from "../lib/users";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import { loadCloudProgress, enterLocalMode, setCurrentUsername } from "../lib/progress";
import { migrateLocalStorageToCloud } from "../lib/migrate";

export interface AuthState {
  isLoggedIn: boolean;
  username: string | null;
  userId: string | null;
  supabaseReady: boolean; // supabase 客户端是否配置好
  migrating: boolean; // 迁移中
  migrationInfo: { lessons: number; notes: number; goals: number } | null;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: false,
    username: null,
    userId: null,
    supabaseReady: isSupabaseConfigured(),
    migrating: false,
    migrationInfo: null,
  });

  useEffect(() => {
    if (!supabase) {
      setAuthState((s) => ({ ...s, supabaseReady: false }));
      return;
    }

    let cancelled = false;

    const applyAuth = async (user: AuthUser | null) => {
      if (cancelled) return;
      if (!user) {
        enterLocalMode();
        setAuthState((s) => ({
          ...s,
          isLoggedIn: false,
          username: null,
          userId: null,
          migrating: false,
        }));
        return;
      }
      setAuthState((s) => ({
        ...s,
        isLoggedIn: true,
        username: user.username,
        userId: user.id,
        migrating: true,
      }));
      // 1. 加载云端 cache
      await loadCloudProgress(user.id, user.username);
      // 2. 检测并迁移 localStorage 旧数据
      const result = await migrateLocalStorageToCloud(user.id, user.username);
      if (cancelled) return;
      setAuthState((s) => ({
        ...s,
        migrating: false,
        migrationInfo: result.migrated
          ? result.counts ?? null
          : null,
      }));
      // 3. 刷新页面，让所有组件基于最新 cache 重新渲染
      //    （避免某些组件已经按 localStorage 旧数据渲染过）
      window.location.reload();
    };

    // 兜底：初次加载时 getSession 拿到当前会话
    void (async () => {
      const { data, error } = await supabase.auth.getSession();
      if (cancelled) return;
      if (error) {
        console.warn("[auth] getSession 出错：", error.message);
        return;
      }
      if (data.session?.user) {
        const u = await getCurrentAuthUser();
        await applyAuth(u);
      }
    })();

    // 监听后续变化（登录、登出、token 刷新）
    const { data: sub } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (cancelled) return;
      if (event === "SIGNED_IN" && session?.user) {
        const u = await getCurrentAuthUser();
        await applyAuth(u);
      } else if (event === "SIGNED_OUT") {
        await applyAuth(null);
        // 登出后强制刷新，确保组件切回游客模式
        window.location.reload();
      } else if (event === "TOKEN_REFRESHED") {
        // 不需要重做
      }
    });

    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  const register = async (
    username: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> => {
    const result = await registerUser(username, password);
    if (result.success) {
      // 注册成功后 onAuthStateChange(SIGNED_IN) 会接管
      // 临时更新 UI 状态
      setAuthState((s) => ({
        ...s,
        isLoggedIn: true,
        username: username.trim(),
        migrating: true,
      }));
    }
    return result;
  };

  const login = async (
    username: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> => {
    const result = await loginUser(username, password);
    if (result.success) {
      // 同样由 onAuthStateChange(SIGNED_IN) 接管后续
      setAuthState((s) => ({ ...s, migrating: true }));
    }
    return result;
  };

  const logout = async () => {
    await logoutUser();
    // onAuthStateChange(SIGNED_OUT) 接管
  };

  const setGuestUsername = (username: string) => {
    setCurrentUsername(username);
  };

  return {
    isLoggedIn: authState.isLoggedIn,
    username: authState.username,
    userId: authState.userId,
    supabaseReady: authState.supabaseReady,
    migrating: authState.migrating,
    migrationInfo: authState.migrationInfo,
    register,
    login,
    logout,
    setGuestUsername,
  };
}
