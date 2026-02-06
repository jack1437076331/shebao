'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function UploadPage() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error' | null; text: string }>({ type: null, text: '' })
  const router = useRouter()

  // 处理文件上传
  const handleFileUpload = async (endpoint: string, fileType: string) => {
    setLoading(true)
    setMessage({ type: null, text: '' })

    try {
      // 选择文件
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = '.xlsx,.xls'
      input.multiple = false

      input.onchange = async (e) => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (!file) {
          setLoading(false)
          return
        }

        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData,
        })

        const result = await response.json()

        if (result.success) {
          setMessage({ type: 'success', text: result.message })
        } else {
          setMessage({ type: 'error', text: result.error || '上传失败' })
        }

        setLoading(false)
      }

      input.click()
    } catch (error) {
      setMessage({ type: 'error', text: '上传失败，请重试' })
      setLoading(false)
    }
  }

  // 执行计算
  const handleCalculate = async () => {
    setLoading(true)
    setMessage({ type: null, text: '' })

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
      })

      const result = await response.json()

      if (result.success) {
        setMessage({ type: 'success', text: result.message })
        // 计算完成后跳转到结果页面
        setTimeout(() => {
          router.push('/results')
        }, 1500)
      } else {
        setMessage({ type: 'error', text: result.error || '计算失败' })
      }

      setLoading(false)
    } catch (error) {
      setMessage({ type: 'error', text: '计算失败，请重试' })
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">数据上传与操作</h1>
          <p className="text-lg text-gray-600">上传数据并执行计算</p>
        </div>

        {/* 返回主页链接 */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回主页
          </Link>
        </div>

        {/* 操作按钮 */}
        <div className="space-y-6">
          {/* 上传社保标准数据 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4 flex-1">
                <h2 className="text-lg font-medium text-gray-900 mb-1">上传社保标准数据</h2>
                <p className="text-gray-600 text-sm mb-3">
                  上传包含城市社保标准的 Excel 文件，需要包含：city_name, year, base_min, base_max, rate 列
                </p>
                <button
                  onClick={() => handleFileUpload('/api/upload/cities', '社保标准')}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? '上传中...' : '选择文件上传'}
                </button>
              </div>
            </div>
          </div>

          {/* 上传工资数据 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
              <div className="ml-4 flex-1">
                <h2 className="text-lg font-medium text-gray-900 mb-1">上传工资数据</h2>
                <p className="text-gray-600 text-sm mb-3">
                  上传包含员工工资的 Excel 文件，需要包含：employee_id, employee_name, month, salary_amount 列
                </p>
                <button
                  onClick={() => handleFileUpload('/api/upload/salaries', '工资数据')}
                  disabled={loading}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? '上传中...' : '选择文件上传'}
                </button>
              </div>
            </div>
          </div>

          {/* 执行计算 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4 flex-1">
                <h2 className="text-lg font-medium text-gray-900 mb-1">执行计算并存储结果</h2>
                <p className="text-gray-600 text-sm mb-3">
                  根据上传的工资数据和社保标准，计算每位员工的社保费用
                </p>
                <button
                  onClick={handleCalculate}
                  disabled={loading}
                  className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? '计算中...' : '开始计算'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 消息提示 */}
        {message.text && (
          <div className={`mt-6 p-4 rounded-md ${
            message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
          }`}>
            {message.text}
          </div>
        )}

        {/* 数据格式说明 */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-medium text-blue-900 mb-3">Excel 文件格式要求</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-blue-700 mb-2">社保标准文件</h4>
              <ul className="text-blue-600 space-y-1">
                <li>• city_name: 城市名（如"佛山"）</li>
                <li>• year: 年份（如"2024"）</li>
                <li>• base_min: 社保基数下限</li>
                <li>• base_max: 社保基数上限</li>
                <li>• rate: 缴纳比例（如0.15）</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-700 mb-2">工资数据文件</h4>
              <ul className="text-blue-600 space-y-1">
                <li>• employee_id: 员工工号</li>
                <li>• employee_name: 员工姓名</li>
                <li>• month: 月份（YYYYMM，如202401）</li>
                <li>• salary_amount: 月工资</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}