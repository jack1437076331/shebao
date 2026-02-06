import { supabase } from './supabase'

/**
 * 计算五险一金的核心函数
 * 执行步骤：
 * 1. 从 salaries 表读取所有数据
 * 2. 按员工和年份分组，计算年度月平均工资
 * 3. 获取佛山城市标准
 * 4. 确定缴费基数
 * 5. 计算公司缴纳金额
 * 6. 将结果存入 results 表
 */
export async function calculateAndStore() {
  try {
    // 1. 从 salaries 表读取所有数据
    const { data: salaries, error: salariesError } = await supabase
      .from('salaries')
      .select('*')

    if (salariesError) {
      throw new Error(`读取工资数据失败: ${salariesError.message}`)
    }

    if (!salaries || salaries.length === 0) {
      throw new Error('工资数据表为空')
    }

    // 2. 按员工和年份分组，计算年度月平均工资
    const employeeStats: Record<string, Record<string, number[]>> = {}

    salaries.forEach(record => {
      const year = record.month.substring(0, 4) // 提取年份 (YYYY)
      const employeeName = record.employee_name

      if (!employeeStats[employeeName]) {
        employeeStats[employeeName] = {}
      }

      if (!employeeStats[employeeName][year]) {
        employeeStats[employeeName][year] = []
      }

      employeeStats[employeeName][year].push(record.salary_amount)
    })

    // 计算年度月平均工资
    const avgSalaries: Array<{
      employee_name: string
      year: string
      avg_salary: number
    }> = []

    Object.entries(employeeStats).forEach(([employeeName, yearsData]) => {
      Object.entries(yearsData).forEach(([year, salaries]) => {
        const avgSalary = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length
        avgSalaries.push({
          employee_name: employeeName,
          year,
          avg_salary: parseFloat(avgSalary.toFixed(2))
        })
      })
    })

    // 3. 获取佛山城市标准（使用最近一年的数据）
    const { data: cities, error: citiesError } = await supabase
      .from('cities')
      .select('*')
      .eq('city_name', '佛山')
      .order('year', { ascending: false })
      .limit(1)

    if (citiesError) {
      throw new Error(`获取城市标准失败: ${citiesError.message}`)
    }

    if (!cities || cities.length === 0) {
      throw new Error('未找到佛山的城市社保标准数据')
    }

    const foshanCity = cities[0]

    // 4. 确定缴费基数并计算公司缴纳金额
    const results: Array<{
      employee_name: string
      avg_salary: number
      contribution_base: number
      company_fee: number
    }> = []

    avgSalaries.forEach(({ employee_name, year, avg_salary }) => {
      // 如果计算结果不是佛山的数据年份，跳过
      if (year !== foshanCity.year) {
        return
      }

      // 确定缴费基数
      let contributionBase: number
      if (avg_salary < foshanCity.base_min) {
        contributionBase = foshanCity.base_min
      } else if (avg_salary > foshanCity.base_max) {
        contributionBase = foshanCity.base_max
      } else {
        contributionBase = parseFloat(avg_salary.toFixed(2))
      }

      // 计算公司缴纳金额
      const companyFee = parseFloat((contributionBase * foshanCity.rate).toFixed(2))

      results.push({
        employee_name,
        avg_salary,
        contribution_base: contributionBase,
        company_fee: companyFee
      })
    })

    // 5. 清空 results 表
    const { error: deleteError } = await supabase
      .from('results')
      .delete()
      .neq('id', -1) // 删除所有行

    if (deleteError) {
      throw new Error(`清空结果表失败: ${deleteError.message}`)
    }

    // 6. 将计算结果存入 results 表
    if (results.length > 0) {
      const { error: insertError } = await supabase
        .from('results')
        .insert(results)

      if (insertError) {
        throw new Error(`插入计算结果失败: ${insertError.message}`)
      }
    }

    return {
      success: true,
      message: `成功计算 ${results.length} 名员工的社保费用`,
      count: results.length
    }

  } catch (error) {
    console.error('计算社保费用时发生错误:', error)
    throw error
  }
}

/**
 * 获取所有计算结果
 */
export async function getResults() {
  try {
    const { data, error } = await supabase
      .from('results')
      .select('*')
      .order('employee_name')

    if (error) {
      throw new Error(`获取计算结果失败: ${error.message}`)
    }

    return {
      success: true,
      data: data || []
    }
  } catch (error) {
    console.error('获取计算结果时发生错误:', error)
    throw error
  }
}

/**
 * 检查数据是否已存在
 */
export async function checkDataExists() {
  try {
    const [citiesResult, salariesResult] = await Promise.all([
      supabase.from('cities').select('count', { count: 'exact', head: true }),
      supabase.from('salaries').select('count', { count: 'exact', head: true })
    ])

    return {
      citiesCount: citiesResult.count || 0,
      salariesCount: salariesResult.count || 0,
      hasCities: citiesResult.count && citiesResult.count > 0,
      hasSalaries: salariesResult.count && salariesResult.count > 0
    }
  } catch (error) {
    console.error('检查数据存在时发生错误:', error)
    throw error
  }
}