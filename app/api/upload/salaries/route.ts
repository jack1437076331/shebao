import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import * as XLSX from 'xlsx'

// 定义工资数据类型
interface SalaryData {
  employee_id?: string
  employee_name?: string
  month?: string
  salary_amount?: number | string
}

export async function POST(request: NextRequest) {
  try {
    // 检查是否有文件
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: '请上传 Excel 文件' },
        { status: 400 }
      )
    }

    // 验证文件类型
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      return NextResponse.json(
        { error: '请上传 Excel 文件（.xlsx 或 .xls）' },
        { status: 400 }
      )
    }

    // 读取 Excel 文件
    const buffer = Buffer.from(await file.arrayBuffer())
    const workbook = XLSX.read(buffer, { type: 'buffer' })

    // 获取第一个工作表
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]

    // 将工作表转换为 JSON
    const jsonData = XLSX.utils.sheet_to_json(worksheet) as SalaryData[]

    // 验证数据格式
    const salariesData = []

    for (let i = 0; i < jsonData.length; i++) {
      const row = jsonData[i]

      // 检查必要字段
      if (!row.employee_id || !row.employee_name || !row.month || !row.salary_amount) {
        throw new Error(`第 ${i + 1} 行：缺少必要字段（employee_id, employee_name, month, salary_amount）`)
      }

      // 验证数据类型
      const salary = {
        employee_id: String(row.employee_id).trim(),
        employee_name: String(row.employee_name).trim(),
        month: String(row.month).trim(),
        salary_amount: parseInt(String(row.salary_amount))
      }

      // 验证数据格式
      if (isNaN(salary.salary_amount) || salary.salary_amount <= 0) {
        throw new Error(`第 ${i + 1} 行：工资金额必须是正数`)
      }

      // 验证月份格式（YYYYMM）
      if (!/^\d{4}(0[1-9]|1[0-2])$/.test(salary.month)) {
        throw new Error(`第 ${i + 1} 行：月份格式应为 YYYYMM（如 202401）`)
      }

      salariesData.push(salary)
    }

    // 清空现有数据
    const { error: deleteError } = await supabase
      .from('salaries')
      .delete()
      .neq('id', -1)

    if (deleteError) {
      throw new Error(`清空现有数据失败: ${deleteError.message}`)
    }

    // 插入新数据
    const { error: insertError } = await supabase
      .from('salaries')
      .insert(salariesData)

    if (insertError) {
      throw new Error(`插入数据失败: ${insertError.message}`)
    }

    return NextResponse.json({
      success: true,
      message: `成功上传 ${salariesData.length} 条员工工资数据`,
      count: salariesData.length
    })

  } catch (error) {
    console.error('上传工资数据失败:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '上传失败' },
      { status: 500 }
    )
  }
}