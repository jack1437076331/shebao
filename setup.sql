-- 社保计算器数据库初始化脚本

-- 创建 cities 表（城市标准表）
CREATE TABLE IF NOT EXISTS cities (
    id SERIAL PRIMARY KEY,
    city_name TEXT NOT NULL,
    year TEXT NOT NULL,
    base_min INTEGER NOT NULL,
    base_max INTEGER NOT NULL,
    rate FLOAT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建 salaries 表（员工工资表）
CREATE TABLE IF NOT EXISTS salaries (
    id SERIAL PRIMARY KEY,
    employee_id TEXT NOT NULL,
    employee_name TEXT NOT NULL,
    month TEXT NOT NULL, -- YYYYMM 格式
    salary_amount INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建 results 表（计算结果表）
CREATE TABLE IF NOT EXISTS results (
    id SERIAL PRIMARY KEY,
    employee_name TEXT NOT NULL,
    avg_salary FLOAT NOT NULL,
    contribution_base FLOAT NOT NULL,
    company_fee FLOAT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引以优化查询性能
CREATE INDEX IF NOT EXISTS idx_cities_city_year ON cities(city_name, year);
CREATE INDEX IF NOT EXISTS idx_salaries_employee_month ON salaries(employee_name, month);
CREATE INDEX IF NOT EXISTS idx_salaries_year ON salaries(LEFT(month, 4));
CREATE INDEX IF NOT EXISTS idx_results_employee_name ON results(employee_name);

-- 开启 RLS (Row Level Security)
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE salaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;

-- RLS 策略：允许匿名用户插入数据（用于数据上传）
CREATE POLICY "Allow public insert" ON cities FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert" ON salaries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert" ON results FOR INSERT WITH CHECK (true);

-- RLS 策略：允许匿名用户读取数据
CREATE POLICY "Allow public read" ON cities FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON salaries FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON results FOR SELECT USING (true);