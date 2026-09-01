// Supabase Database 类型（手写，与 supabase/schema.sql 一一对应）
// 给 supabase client 用，让 .from('xxx').select() 返回正确的字段类型

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          created_at: string;
          last_login_at: string | null;
        };
        Insert: {
          id: string;
          username: string;
          created_at?: string;
          last_login_at?: string | null;
        };
        Update: {
          id?: string;
          username?: string;
          created_at?: string;
          last_login_at?: string | null;
        };
        Relationships: [];
      };
      lesson_completions: {
        Row: {
          user_id: string;
          lesson_id: string;
          completed_at: string;
          code_snapshot: string | null;
        };
        Insert: {
          user_id: string;
          lesson_id: string;
          completed_at?: string;
          code_snapshot?: string | null;
        };
        Update: {
          user_id?: string;
          lesson_id?: string;
          completed_at?: string;
          code_snapshot?: string | null;
        };
        Relationships: [];
      };
      user_stats: {
        Row: {
          user_id: string;
          streak_days: number;
          last_learn_date: string | null;
          total_completed: number;
          xp: number;
          level: number;
          points: number;
          achievements: Json;
          milestones: Json;
          daily_tasks: Json;
          code_quality_scores: Json;
          lesson_notes: Json;
          learning_goals: Json;
          weekly_reports: Json;
          last_review_at: string | null;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          streak_days?: number;
          last_learn_date?: string | null;
          total_completed?: number;
          xp?: number;
          level?: number;
          points?: number;
          achievements?: Json;
          milestones?: Json;
          daily_tasks?: Json;
          code_quality_scores?: Json;
          lesson_notes?: Json;
          learning_goals?: Json;
          weekly_reports?: Json;
          last_review_at?: string | null;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          streak_days?: number;
          last_learn_date?: string | null;
          total_completed?: number;
          xp?: number;
          level?: number;
          points?: number;
          achievements?: Json;
          milestones?: Json;
          daily_tasks?: Json;
          code_quality_scores?: Json;
          lesson_notes?: Json;
          learning_goals?: Json;
          weekly_reports?: Json;
          last_review_at?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
