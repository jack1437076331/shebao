import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

// 创建 Supabase 客户端实例
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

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