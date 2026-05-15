package com.ems.repository;

import com.ems.model.Department;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class DepartmentRepository {

    @Autowired
    private JdbcTemplate db;

    private final String SELECT =
        "SELECT d.*, COUNT(e.id) AS emp_count FROM departments d " +
        "LEFT JOIN employees e ON d.id = e.department_id AND e.status='ACTIVE' " +
        "GROUP BY d.id ";

    private Department map(java.sql.ResultSet rs, int r) throws java.sql.SQLException {
        Department d = new Department();
        d.setId(rs.getInt("id"));
        d.setName(rs.getString("name"));
        d.setManagerName(rs.getString("manager_name"));
        d.setEmployeeCount(rs.getInt("emp_count"));
        return d;
    }

    public List<Department> findAll() {
        return db.query(SELECT + "ORDER BY d.id ASC", this::map);
    }

    public Department findById(int id) {
        List<Department> list = db.query(SELECT + "HAVING d.id = ?", this::map, id);
        return list.isEmpty() ? null : list.get(0);
    }

    public int save(Department d) {
        return db.update("INSERT INTO departments (name, manager_name) VALUES (?, ?)",
            d.getName(), d.getManagerName());
    }

    public int update(Department d) {
        return db.update("UPDATE departments SET name=?, manager_name=? WHERE id=?",
            d.getName(), d.getManagerName(), d.getId());
    }

    public int delete(int id) {
        return db.update("DELETE FROM departments WHERE id=?", id);
    }

    public int count() {
        Integer c = db.queryForObject("SELECT COUNT(*) FROM departments", Integer.class);
        return c != null ? c : 0;
    }
}
