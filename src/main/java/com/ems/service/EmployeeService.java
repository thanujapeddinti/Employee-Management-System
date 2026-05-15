package com.ems.service;

import com.ems.model.Employee;
import com.ems.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EmployeeService {

    @Autowired private EmployeeRepository repo;

    public List<Employee> getAll()               { return repo.findAll(); }
    public Employee       getById(int id)         { return repo.findById(id); }
    public List<Employee> search(String keyword)  { return repo.search(keyword); }
    public int            add(Employee e)          { return repo.save(e); }
    public int            update(Employee e)       { return repo.update(e); }
    public int            delete(int id)           { return repo.delete(id); }
    public int            count()                  { return repo.countActive(); }
}
