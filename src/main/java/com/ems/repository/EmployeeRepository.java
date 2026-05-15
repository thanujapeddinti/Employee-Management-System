package com.ems.repository;

import com.ems.model.Employee;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

@Repository
public class EmployeeRepository {

    @Autowired
    private JdbcTemplate db;

    private final RowMapper<Employee> mapper = (rs, r) -> {
        Employee e = new Employee();
        e.setId(rs.getInt("id"));
        e.setName(rs.getString("name"));
        e.setEmail(rs.getString("email"));
        e.setPhone(rs.getString("phone"));
        e.setAddress(rs.getString("address"));
        e.setDepartmentId(rs.getInt("department_id"));
        e.setDesignation(rs.getString("designation"));
        e.setSalary(rs.getDouble("salary"));
        e.setStatus(rs.getString("status"));
        try { e.setDepartmentName(rs.getString("dept_name")); } catch (SQLException ex) {}
        return e;
    };

    private final String SELECT_WITH_DEPT =
        "SELECT e.*, d.name AS dept_name FROM employees e " +
        "LEFT JOIN departments d ON e.department_id = d.id ";

    public List<Employee> findAll() {
        return db.query(SELECT_WITH_DEPT + "WHERE e.status = 'ACTIVE' ORDER BY e.id ASC", mapper);
    }

    public Employee findById(int id) {
        List<Employee> list = db.query(SELECT_WITH_DEPT + "WHERE e.id = ?", mapper, id);
        return list.isEmpty() ? null : list.get(0);
    }

    public List<Employee> search(String keyword) {
        String sql = SELECT_WITH_DEPT +
            "WHERE e.status = 'ACTIVE' AND (e.name LIKE ? OR CAST(e.id AS CHAR) LIKE ?)";
        String k = "%" + keyword + "%";
        return db.query(sql, mapper, k, k);
    }

    public int save(Employee e) {
        return db.update(
            "INSERT INTO employees (name,email,phone,address,department_id,designation,salary,status) VALUES(?,?,?,?,?,?,?,'ACTIVE')",
            e.getName(), e.getEmail(), e.getPhone(), e.getAddress(),
            e.getDepartmentId(), e.getDesignation(), e.getSalary());
    }

    public int update(Employee e) {
        return db.update(
            "UPDATE employees SET name=?,email=?,phone=?,address=?,department_id=?,designation=?,salary=? WHERE id=?",
            e.getName(), e.getEmail(), e.getPhone(), e.getAddress(),
            e.getDepartmentId(), e.getDesignation(), e.getSalary(), e.getId());
    }

    public int delete(int id) {
        return db.update("UPDATE employees SET status='INACTIVE' WHERE id=?", id);
    }

    public int countActive() {
        Integer c = db.queryForObject("SELECT COUNT(*) FROM employees WHERE status='ACTIVE'", Integer.class);
        return c != null ? c : 0;
    }
}
