package com.ems.controller;

import com.ems.model.Employee;
import com.ems.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    @Autowired private EmployeeService service;

    @GetMapping
    public List<Employee> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable int id) {
        Employee e = service.getById(id);
        return e != null ? ResponseEntity.ok(e)
            : ResponseEntity.notFound().build();
    }

    @GetMapping("/search")
    public List<Employee> search(@RequestParam String keyword) {
        return service.search(keyword);
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> add(@RequestBody Employee e) {
        service.add(e);
        return ResponseEntity.ok(Map.of("message", "Employee added successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> update(@PathVariable int id, @RequestBody Employee e) {
        e.setId(id);
        service.update(e);
        return ResponseEntity.ok(Map.of("message", "Employee updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable int id) {
        service.delete(id);
        return ResponseEntity.ok(Map.of("message", "Employee deleted successfully"));
    }

    @GetMapping("/count")
    public Map<String, Integer> count() {
        return Map.of("count", service.count());
    }
}
