import { NextRequest, NextResponse } from 'next/server'
import { getResults } from '@/lib/calculate'

export async function GET(request: NextRequest) {
  try {
    const result = await getResults()

    // 如果没有数据，返回提示信息
    if (!result.data || result.data.length === 0) {
      return NextResponse.json(
        {
          success: true,
          message: '暂无计算结果',
          data: [],
          hasError: true // 前端可以用这个判断是否显示"你的输入有误"
        }
      )
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('获取计算结果失败:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '获取结果失败' },
      { status: 500 }
    )
  }
}