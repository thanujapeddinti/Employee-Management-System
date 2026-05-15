# Employee Management System (EMS)

A full-stack web application for managing employees, departments, and payroll.

## Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript (Fetch API)
- **Backend**: Java 17, Spring Boot 3.2, Spring Security, JDBC
- **Database**: MySQL 8+
- **Auth**: JWT (JSON Web Tokens) + BCrypt

---

## Quick Start

### Step 1 — Database Setup

1. Open MySQL and run the SQL script:
   ```bash
   mysql -u root -p < sql/employee_management.sql
   ```
   This creates `ems_db` with all tables and sample data.

### Step 2 — Configure Database Password

Edit `src/main/resources/application.properties`:
```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### Step 3 — Run the Application

```bash
mvn spring-boot:run
```

Open your browser at: **http://localhost:8080**

---

## Default Login Credentials

| Role  | Email            | Password  |
|-------|-----------------|-----------|
| Admin | admin@ems.com   | admin123  |
| Staff | staff@ems.com   | staff123  |

> **Note**: If you see "Invalid credentials", re-run the SQL script to reset the password hashes.

---

## Project Structure

```
EmployeeManagementSystem/
├── pom.xml
├── README.md
├── sql/
│   └── employee_management.sql        ← Run this first
└── src/main/
    ├── java/com/ems/
    │   ├── EmsApplication.java
    │   ├── config/
    │   │   ├── SecurityConfig.java
    │   │   ├── JwtUtil.java
    │   │   └── JwtFilter.java
    │   ├── controller/
    │   │   ├── LoginController.java
    │   │   ├── EmployeeController.java
    │   │   ├── DepartmentController.java
    │   │   └── PayrollController.java
    │   ├── service/
    │   │   ├── AuthService.java
    │   │   ├── EmployeeService.java
    │   │   ├── DepartmentService.java
    │   │   └── PayrollService.java
    │   ├── repository/
    │   │   ├── UserRepository.java
    │   │   ├── EmployeeRepository.java
    │   │   ├── DepartmentRepository.java
    │   │   └── PayrollRepository.java
    │   └── model/
    │       ├── User.java
    │       ├── Employee.java
    │       ├── Department.java
    │       └── Payroll.java
    └── resources/
        ├── application.properties
        └── static/
            ├── login.html
            ├── dashboard.html
            ├── employee.html
            ├── department.html
            ├── payroll.html
            ├── css/style.css
            └── js/
                ├── auth.js
                ├── api.js
                ├── dashboard.js
                ├── employee.js
                ├── department.js
                └── payroll.js
```

---

## REST API Endpoints

### Auth
| Method | Endpoint           | Description           |
|--------|-------------------|-----------------------|
| POST   | /api/auth/login   | Login, returns JWT    |

### Employees
| Method | Endpoint                    | Description        |
|--------|-----------------------------|--------------------|
| GET    | /api/employees              | List all           |
| GET    | /api/employees/{id}         | Get by ID          |
| GET    | /api/employees/search?keyword= | Search           |
| POST   | /api/employees              | Add employee       |
| PUT    | /api/employees/{id}         | Update employee    |
| DELETE | /api/employees/{id}         | Soft delete        |
| GET    | /api/employees/count        | Active count       |

### Departments
| Method | Endpoint                 | Description         |
|--------|--------------------------|---------------------|
| GET    | /api/departments         | List all            |
| GET    | /api/departments/{id}    | Get by ID           |
| POST   | /api/departments         | Add department      |
| PUT    | /api/departments/{id}    | Update department   |
| DELETE | /api/departments/{id}    | Delete department   |
| GET    | /api/departments/count   | Total count         |

### Payroll
| Method | Endpoint                        | Description          |
|--------|---------------------------------|----------------------|
| GET    | /api/payroll                    | List all records     |
| GET    | /api/payroll/employee/{empId}   | By employee          |
| POST   | /api/payroll                    | Add payroll          |
| PUT    | /api/payroll/{id}               | Update payroll       |
| DELETE | /api/payroll/{id}               | Delete payroll       |
| GET    | /api/payroll/summary            | Monthly total        |

---

## Features

- ✅ JWT-based authentication (24-hour token)
- ✅ BCrypt password hashing
- ✅ Role-based access (ADMIN / EMPLOYEE)
- ✅ Full CRUD for Employees, Departments, Payroll
- ✅ Live search on all tables
- ✅ Auto net salary calculation (Basic + Bonus − Deductions)
- ✅ Soft delete for employees (status = INACTIVE)
- ✅ Responsive sidebar layout
- ✅ Token validation on every page load

---

## Troubleshooting

**"Invalid credentials"**
→ Re-run `sql/employee_management.sql` to reset password hashes.

**Page goes directly to dashboard without login**
→ Open DevTools → Application → Local Storage → Clear all, then refresh.

**403 on API calls**
→ The JWT token may have expired. Log out and log in again.

**Connection refused**
→ Make sure MySQL is running and the password in `application.properties` is correct.
