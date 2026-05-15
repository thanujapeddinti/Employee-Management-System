package com.ems.service;

import com.ems.model.Department;
import com.ems.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DepartmentService {

    @Autowired private DepartmentRepository repo;

    public List<Department> getAll()                { return repo.findAll(); }
    public Department       getById(int id)          { return repo.findById(id); }
    public int              add(Department d)         { return repo.save(d); }
    public int              update(Department d)      { return repo.update(d); }
    public int              delete(int id)            { return repo.delete(id); }
    public int              count()                   { return repo.count(); }
}
