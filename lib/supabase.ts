import { createClient } from '@supabase/supabase-js'

// 从环境变量获取配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
}

// 创建 Supabase 客户端实例
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)

// 导出类型定义（可选，用于类型安全）
export type Database = {
  public: {
    Tables: {
      cities: {
        Row: {
          id: number
          city_name: string
          year: string
          base_min: number
          base_max: number
          rate: number
        }
        Insert: {
          id?: number
          city_name: string
          year: string
          base_min: number
          base_max: number
          rate: number
        }
      }
      salaries: {
        Row: {
          id: number
          employee_id: string
          employee_name: string
          month: string
          salary_amount: number
        }
        Insert: {
          id?: number
          employee_id: string
          employee_name: string
          month: string
          salary_amount: number
        }
      }
      results: {
        Row: {
          id: number
          employee_name: string
          avg_salary: number
          contribution_base: number
          company_fee: number
        }
        Insert: {
          id?: number
          employee_name: string
          avg_salary: number
          contribution_base: number
          company_fee: number
        }
      }
    }
  }
}