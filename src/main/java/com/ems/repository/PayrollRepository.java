package com.ems.repository;

import com.ems.model.Payroll;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class PayrollRepository {

    @Autowired
    private JdbcTemplate db;

    private final String SELECT =
        "SELECT p.*, e.name AS emp_name FROM payroll p " +
        "JOIN employees e ON p.employee_id = e.id ";

    private Payroll map(java.sql.ResultSet rs, int r) throws java.sql.SQLException {
        Payroll p = new Payroll();
        p.setId(rs.getInt("id"));
        p.setEmployeeId(rs.getInt("employee_id"));
        p.setEmployeeName(rs.getString("emp_name"));
        p.setMonth(rs.getString("month"));
        p.setBasicSalary(rs.getDouble("basic_salary"));
        p.setBonus(rs.getDouble("bonus"));
        p.setDeductions(rs.getDouble("deductions"));
        p.setNetSalary(rs.getDouble("net_salary"));
        p.setGeneratedAt(rs.getString("generated_at"));
        return p;
    }

    public List<Payroll> findAll() {
        return db.query(SELECT + "ORDER BY p.id ASC", this::map);
    }

    public List<Payroll> findByEmployee(int empId) {
        return db.query(SELECT + "WHERE p.employee_id = ? ORDER BY p.id DESC", this::map, empId);
    }

    public int save(Payroll p) {
        double net = p.getBasicSalary() + p.getBonus() - p.getDeductions();
        p.setNetSalary(net);
        return db.update(
            "INSERT INTO payroll (employee_id, month, basic_salary, bonus, deductions, net_salary) VALUES(?,?,?,?,?,?)",
            p.getEmployeeId(), p.getMonth(), p.getBasicSalary(), p.getBonus(), p.getDeductions(), net);
    }

    public int update(Payroll p) {
        double net = p.getBasicSalary() + p.getBonus() - p.getDeductions();
        p.setNetSalary(net);
        return db.update(
            "UPDATE payroll SET month=?, basic_salary=?, bonus=?, deductions=?, net_salary=? WHERE id=?",
            p.getMonth(), p.getBasicSalary(), p.getBonus(), p.getDeductions(), net, p.getId());
    }

    public int delete(int id) {
        return db.update("DELETE FROM payroll WHERE id=?", id);
    }

    public double totalNetSalary() {
        Double t = db.queryForObject(
            "SELECT COALESCE(SUM(net_salary),0) FROM payroll WHERE MONTH(generated_at)=MONTH(NOW())",
            Double.class);
        return t != null ? t : 0.0;
    }
}
