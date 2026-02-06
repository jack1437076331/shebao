/**
 * 员工工资示例文件 (salaries)
 * 使用说明：
 * 1. 运行 node examples/salaries-example.js
 * 2. 将生成的 salaries-example.xlsx 用于上传
 */

const XLSX = require('xlsx')
const path = require('path')

// 示例数据：2024 年员工工资数据
const salariesData = [
  // 张三 - 2024年工资
  { employee_id: 'E001', employee_name: '张三', month: '202401', salary_amount: 8000 },
  { employee_id: 'E001', employee_name: '张三', month: '202402', salary_amount: 8500 },
  { employee_id: 'E001', employee_name: '张三', month: '202403', salary_amount: 8200 },
  { employee_id: 'E001', employee_name: '张三', month: '202404', salary_amount: 8800 },
  { employee_id: 'E001', employee_name: '张三', month: '202405', salary_amount: 8100 },
  { employee_id: 'E001', employee_name: '张三', month: '202406', salary_amount: 8300 },
  { employee_id: 'E001', employee_name: '张三', month: '202407', salary_amount: 8600 },
  { employee_id: 'E001', employee_name: '张三', month: '202408', salary_amount: 8400 },
  { employee_id: 'E001', employee_name: '张三', month: '202409', salary_amount: 8200 },
  { employee_id: 'E001', employee_name: '张三', month: '202410', salary_amount: 8700 },
  { employee_id: 'E001', employee_name: '张三', month: '202411', salary_amount: 8500 },
  { employee_id: 'E001', employee_name: '张三', month: '202412', salary_amount: 9000 },

  // 李四 - 2024年工资
  { employee_id: 'E002', employee_name: '李四', month: '202401', salary_amount: 12000 },
  { employee_id: 'E002', employee_name: '李四', month: '202402', salary_amount: 12500 },
  { employee_id: 'E002', employee_name: '李四', month: '202403', salary_amount: 12300 },
  { employee_id: 'E002', employee_name: '李四', month: '202404', salary_amount: 12800 },
  { employee_id: 'E002', employee_name: '李四', month: '202405', salary_amount: 12200 },
  { employee_id: 'E002', employee_name: '李四', month: '202406', salary_amount: 12600 },
  { employee_id: 'E002', employee_name: '李四', month: '202407', salary_amount: 12900 },
  { employee_id: 'E002', employee_name: '李四', month: '202408', salary_amount: 12400 },
  { employee_id: 'E002', employee_name: '李四', month: '202409', salary_amount: 12700 },
  { employee_id: 'E002', employee_name: '李四', month: '202410', salary_amount: 13000 },
  { employee_id: 'E002', employee_name: '李四', month: '202411', salary_amount: 12500 },
  { employee_id: 'E002', employee_name: '李四', month: '202412', salary_amount: 13200 },

  // 王五 - 2024年工资（低于基数下限）
  { employee_id: 'E003', employee_name: '王五', month: '202401', salary_amount: 1500 },
  { employee_id: 'E003', employee_name: '王五', month: '202402', salary_amount: 1600 },
  { employee_id: 'E003', employee_name: '王五', month: '202403', salary_amount: 1550 },
  { employee_id: 'E003', employee_name: '王五', month: '202404', salary_amount: 1580 },
  { employee_id: 'E003', employee_name: '王五', month: '202405', salary_amount: 1520 },
  { employee_id: 'E003', employee_name: '王五', month: '202406', salary_amount: 1560 },
  { employee_id: 'E003', employee_name: '王五', month: '202407', salary_amount: 1590 },
  { employee_id: 'E003', employee_name: '王五', month: '202408', salary_amount: 1530 },
  { employee_id: 'E003', employee_name: '王五', month: '202409', salary_amount: 1570 },
  { employee_id: 'E003', employee_name: '王五', month: '202410', salary_amount: 1540 },
  { employee_id: 'E003', employee_name: '王五', month: '202411', salary_amount: 1580 },
  { employee_id: 'E003', employee_name: '王五', month: '202412', salary_amount: 1600 },

  // 赵六 - 2024年工资（高于基数上限）
  { employee_id: 'E004', employee_name: '赵六', month: '202401', salary_amount: 30000 },
  { employee_id: 'E004', employee_name: '赵六', month: '202402', salary_amount: 32000 },
  { employee_id: 'E004', employee_name: '赵六', month: '202403', salary_amount: 31000 },
  { employee_id: 'E004', employee_name: '赵六', month: '202404', salary_amount: 33000 },
  { employee_id: 'E004', employee_name: '赵六', month: '202405', salary_amount: 31500 },
  { employee_id: 'E004', employee_name: '赵六', month: '202406', salary_amount: 32500 },
  { employee_id: 'E004', employee_name: '赵六', month: '202407', salary_amount: 32000 },
  { employee_id: 'E004', employee_name: '赵六', month: '202408', salary_amount: 31800 },
  { employee_id: 'E004', employee_name: '赵六', month: '202409', salary_amount: 32200 },
  { employee_id: 'E004', employee_name: '赵六', month: '202410', salary_amount: 32800 },
  { employee_id: 'E004', employee_name: '赵六', month: '202411', salary_amount: 33000 },
  { employee_id: 'E004', employee_name: '赵六', month: '202412', salary_amount: 33500 }
]

// 创建工作簿
const wb = XLSX.utils.book_new()

// 将数据转换为工作表
const ws = XLSX.utils.json_to_sheet(salariesData)

// 设置列宽
ws['!cols'] = [
  { wch: 12 }, // employee_id
  { wch: 12 }, // employee_name
  { wch: 10 }, // month
  { wch: 12 }  // salary_amount
]

// 将工作表添加到工作簿
XLSX.utils.book_append_sheet(wb, ws, '工资数据')

// 生成 Excel 文件
const outputPath = path.join(__dirname, 'salaries-example.xlsx')
XLSX.writeFile(wb, outputPath)

console.log(`示例文件已生成: ${outputPath}`)
console.log(`共 ${salariesData.length} 条记录，涵盖 ${new Set(salariesData.map(d => d.employee_name)).size} 位员工`)
console.log('\n员工列表及平均工资:')

// 计算并显示每位员工的平均工资
const employeeStats = {}
salariesData.forEach(record => {
  if (!employeeStats[record.employee_name]) {
    employeeStats[record.employee_name] = []
  }
  employeeStats[record.employee_name].push(record.salary_amount)
})

Object.entries(employeeStats).forEach(([name, salaries]) => {
  const avg = salaries.reduce((a, b) => a + b, 0) / salaries.length
  console.log(`  ${name}: ¥${avg.toFixed(2)}`)
})
