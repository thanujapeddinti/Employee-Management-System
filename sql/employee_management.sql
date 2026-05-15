-- ============================================================
--  Employee Management System — Database Setup
--  Run this script in MySQL before starting the application.
--  mysql -u root -p < employee_management.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS ems_db;
USE ems_db;

-- ── Users (login) ────────────────────────────────────────────
CREATE TABLE users (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    email    VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role     ENUM('ADMIN','EMPLOYEE') NOT NULL DEFAULT 'EMPLOYEE'
);

-- ── Departments ──────────────────────────────────────────────
CREATE TABLE departments (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL UNIQUE,
    manager_name VARCHAR(100)
);

-- ── Employees ────────────────────────────────────────────────
CREATE TABLE employees (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL UNIQUE,
    phone         VARCHAR(15),
    address       VARCHAR(255),
    department_id INT,
    designation   VARCHAR(100),
    salary        DECIMAL(12,2) DEFAULT 0.00,
    status        ENUM('ACTIVE','INACTIVE') DEFAULT 'ACTIVE',
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);

-- ── Payroll ──────────────────────────────────────────────────
CREATE TABLE payroll (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    employee_id  INT NOT NULL,
    month        VARCHAR(20) NOT NULL,
    basic_salary DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    bonus        DECIMAL(12,2) DEFAULT 0.00,
    deductions   DECIMAL(12,2) DEFAULT 0.00,
    net_salary   DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ── Sample Departments ───────────────────────────────────────
INSERT INTO departments (name, manager_name) VALUES
('Engineering',  'Rajesh Kumar'),
('HR',           'Priya Sharma'),
('Finance',      'Anand Verma'),
('Marketing',    'Sneha Reddy'),
('Operations',   'Kiran Nair');

-- ── Sample Users ─────────────────────────────────────────────
-- admin@ems.com  / admin123
-- staff@ems.com  / staff123
-- Hashes generated with BCryptPasswordEncoder (strength 10)
INSERT INTO users (email, password, role) VALUES
('admin@ems.com',
 '$2a$10$tH13Pn7MuIRfc6VK7icxIOjybtbmxOyzpVklvtHvJ43asy3eup3aC',
 'ADMIN'),
('staff@ems.com',
 '$2a$10$OcUIu3StClKCJspE358w.OifjoWpPOEAgcfP1xSWV.g/siwZRqxha',
 'EMPLOYEE');

-- NOTE: If the above hashes do not work, run this UPDATE after
-- starting the app once with the HashGen utility described in README.

-- ── Sample Employees ─────────────────────────────────────────
INSERT INTO employees (name, email, phone, address, department_id, designation, salary, status) VALUES
('Ravi Kumar',    'ravi@ems.com',   '9876543210', 'Bangalore, KA',   1, 'Senior Developer',    85000, 'ACTIVE'),
('Priya Sharma',  'priya@ems.com',  '9876543211', 'Mumbai, MH',      2, 'HR Manager',          65000, 'ACTIVE'),
('Arjun Nair',    'arjun@ems.com',  '9876543212', 'Chennai, TN',     1, 'Full Stack Developer', 78000, 'ACTIVE'),
('Sneha Reddy',   'sneha@ems.com',  '9876543213', 'Hyderabad, TS',   3, 'Finance Analyst',     72000, 'ACTIVE'),
('Kiran Raj',     'kiran@ems.com',  '9876543214', 'Pune, MH',        4, 'Marketing Lead',      68000, 'ACTIVE'),
('Meera Pillai',  'meera@ems.com',  '9876543215', 'Kochi, KL',       5, 'Operations Manager',  75000, 'ACTIVE');

-- ── Sample Payroll ───────────────────────────────────────────
INSERT INTO payroll (employee_id, month, basic_salary, bonus, deductions, net_salary) VALUES
(1, 'April-2025',  85000, 5000, 8500,  81500),
(2, 'April-2025',  65000, 3000, 6500,  61500),
(3, 'April-2025',  78000, 4000, 7800,  74200),
(1, 'March-2025',  85000, 5000, 8500,  81500),
(2, 'March-2025',  65000, 2000, 6500,  60500);

SELECT 'Database setup complete!' AS status;
SELECT 'Login: admin@ems.com / admin123' AS credentials;
