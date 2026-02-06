import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import * as XLSX from 'xlsx'

// 定义城市数据类型
interface CityData {
  city_name?: string
  year?: string
  base_min?: number | string
  base_max?: number | string
  rate?: number | string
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
    const jsonData = XLSX.utils.sheet_to_json(worksheet) as CityData[]

    // 验证数据格式
    const citiesData = []

    for (let i = 0; i < jsonData.length; i++) {
      const row = jsonData[i]

      // 检查必要字段
      if (!row.city_name || !row.year || !row.base_min || !row.base_max || !row.rate) {
        throw new Error(`第 ${i + 1} 行：缺少必要字段（city_name, year, base_min, base_max, rate）`)
      }

      // 验证数据类型
      const city = {
        city_name: String(row.city_name).trim(),
        year: String(row.year).trim(),
        base_min: parseInt(String(row.base_min)),
        base_max: parseInt(String(row.base_max)),
        rate: parseFloat(String(row.rate))
      }

      // 验证数据范围
      if (isNaN(city.base_min) || isNaN(city.base_max) || isNaN(city.rate)) {
        throw new Error(`第 ${i + 1} 行：数据格式错误，请确保数字格式正确`)
      }

      if (city.base_min >= city.base_max) {
        throw new Error(`第 ${i + 1} 行：社保基数下限必须小于上限`)
      }

      if (city.rate < 0 || city.rate > 1) {
        throw new Error(`第 ${i + 1} 行：缴纳比例应该在 0 到 1 之间`)
      }

      citiesData.push(city)
    }

    // 清空现有数据
    const { error: deleteError } = await supabase
      .from('cities')
      .delete()
      .neq('id', -1)

    if (deleteError) {
      throw new Error(`清空现有数据失败: ${deleteError.message}`)
    }

    // 插入新数据
    const { error: insertError } = await supabase
      .from('cities')
      .insert(citiesData)

    if (insertError) {
      throw new Error(`插入数据失败: ${insertError.message}`)
    }

    return NextResponse.json({
      success: true,
      message: `成功上传 ${citiesData.length} 条城市社保标准数据`,
      count: citiesData.length
    })

  } catch (error) {
    console.error('上传城市标准数据失败:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '上传失败' },
      { status: 500 }
    )
  }
}