/**
 * 社保标准示例文件 (cities)
 * 使用说明：
 * 1. 运行 node examples/cities-example.js
 * 2. 将生成的 cities-example.xlsx 用于上传
 */

const XLSX = require('xlsx')
const path = require('path')

// 示例数据：佛山 2024 年社保标准
const citiesData = [
  {
    city_name: '佛山',
    year: '2024',
    base_min: 1900,
    base_max: 24930,
    rate: 0.15
  }
]

// 创建工作簿
const wb = XLSX.utils.book_new()

// 将数据转换为工作表
const ws = XLSX.utils.json_to_sheet(citiesData)

// 设置列宽
ws['!cols'] = [
  { wch: 15 }, // city_name
  { wch: 8 },  // year
  { wch: 12 }, // base_min
  { wch: 12 }, // base_max
  { wch: 10 }  // rate
]

// 将工作表添加到工作簿
XLSX.utils.book_append_sheet(wb, ws, '城市标准')

// 生成 Excel 文件
const outputPath = path.join(__dirname, 'cities-example.xlsx')
XLSX.writeFile(wb, outputPath)

console.log(`示例文件已生成: ${outputPath}`)
console.log('文件内容:')
console.log(citiesData)
