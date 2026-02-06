import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">社保计算</h1>
          <p className="text-lg text-gray-600">五险一金计算器 Web 应用</p>
        </div>

        {/* 两个功能卡片 */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* 数据上传卡片 */}
          <Link
            href="/upload"
            className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-8">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-200 transition-colors">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 text-center">数据上传</h2>
              <p className="text-gray-600 text-center">
                上传 Excel 文件，导入员工工资数据和城市社保标准，为后续计算做准备
              </p>
            </div>
          </Link>

          {/* 结果查询卡片 */}
          <Link
            href="/results"
            className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-8">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-green-100 rounded-lg mb-4 group-hover:bg-green-200 transition-colors">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 text-center">结果查询</h2>
              <p className="text-gray-600 text-center">
                查看所有员工的社保计算结果，包括月平均工资、缴费基数和公司缴纳金额
              </p>
            </div>
          </Link>
        </div>

        {/* 使用说明 */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            使用流程：上传数据 → 执行计算 → 查看结果
          </p>
        </div>
      </div>
    </div>
  )
}