// Supabase 客户端单例
// 通过 Vite 环境变量读取 URL 和 anon key

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !anonKey) {
  // 不抛错，让游客模式继续工作；登录相关功能会显示"未配置"提示
  // 这样本地不填 .env 也能浏览和体验
  // eslint-disable-next-line no-console
  console.warn(
    "[supabase] 未配置 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY，" +
      "登录和云端同步将被禁用，参考 SETUP.md 配置。",
  );
}

export const supabase: SupabaseClient<Database> | null =
  url && anonKey
    ? createClient<Database>(url, anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: "python-learn-supabase-auth",
        },
      })
    : null;

export function isSupabaseConfigured(): boolean {
  return supabase !== null;
}
