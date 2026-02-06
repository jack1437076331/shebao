# 数据库设置指南

## 在 Supabase Dashboard 中创建表

1. 访问你的 Supabase Dashboard: https://supabase.com/dashboard/project/hwhyfghwyjkmrihrpkmc
2. 在左侧导航栏中点击 "SQL Editor"
3. 点击 "New query" 按钮
4. 复制 `setup.sql` 文件中的所有 SQL 语句
5. 粘贴到 SQL Editor 中
6. 点击 "Run" 按钮

## 表结构说明

### cities 表
- `id`: 主键
- `city_name`: 城市名（如"佛山"）
- `year`: 年份（如"2024"）
- `base_min`: 社保基数下限
- `base_max`: 社保基数上限
- `rate`: 综合缴纳比例

### salaries 表
- `id`: 主键
- `employee_id`: 员工工号
- `employee_name`: 员工姓名
- `month`: 年份月份（YYYYMM格式）
- `salary_amount`: 月工资

### results 表
- `id`: 主键
- `employee_name`: 员工姓名
- `avg_salary`: 年度月平均工资
- `contribution_base`: 最终缴费基数
- `company_fee`: 公司缴纳金额

## 完成设置后

请在创建表后回到这里，我将继续实现核心计算逻辑和 API 路由。