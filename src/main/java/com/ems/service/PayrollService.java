package com.ems.service;

import com.ems.model.Payroll;
import com.ems.repository.PayrollRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PayrollService {

    @Autowired private PayrollRepository repo;

    public List<Payroll> getAll()                       { return repo.findAll(); }
    public List<Payroll> getByEmployee(int empId)        { return repo.findByEmployee(empId); }
    public int           add(Payroll p)                  { return repo.save(p); }
    public int           update(Payroll p)               { return repo.update(p); }
    public int           delete(int id)                  { return repo.delete(id); }
    public double        totalPayroll()                  { return repo.totalNetSalary(); }
}
