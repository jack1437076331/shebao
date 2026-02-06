import { NextRequest, NextResponse } from 'next/server'
import { calculateAndStore } from '@/lib/calculate'

export async function POST(request: NextRequest) {
  try {
    const result = await calculateAndStore()
    return NextResponse.json(result)
  } catch (error) {
    console.error('执行计算失败:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '计算失败' },
      { status: 500 }
    )
  }
}