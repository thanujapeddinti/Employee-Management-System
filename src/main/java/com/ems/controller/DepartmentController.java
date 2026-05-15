package com.ems.controller;

import com.ems.model.Department;
import com.ems.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "*")
public class DepartmentController {

    @Autowired private DepartmentService service;

    @GetMapping
    public List<Department> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable int id) {
        Department d = service.getById(id);
        return d != null ? ResponseEntity.ok(d)
            : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> add(@RequestBody Department d) {
        service.add(d);
        return ResponseEntity.ok(Map.of("message", "Department added successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> update(@PathVariable int id, @RequestBody Department d) {
        d.setId(id);
        service.update(d);
        return ResponseEntity.ok(Map.of("message", "Department updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable int id) {
        service.delete(id);
        return ResponseEntity.ok(Map.of("message", "Department deleted successfully"));
    }

    @GetMapping("/count")
    public Map<String, Integer> count() {
        return Map.of("count", service.count());
    }
}
