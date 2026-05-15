package com.ems.controller;

import com.ems.model.Payroll;
import com.ems.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "*")
public class PayrollController {

    @Autowired private PayrollService service;

    @GetMapping
    public List<Payroll> getAll() { return service.getAll(); }

    @GetMapping("/employee/{empId}")
    public List<Payroll> getByEmployee(@PathVariable int empId) {
        return service.getByEmployee(empId);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> add(@RequestBody Payroll p) {
        service.add(p);
        return ResponseEntity.ok(Map.of(
            "message", "Payroll added successfully",
            "netSalary", p.getNetSalary()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> update(@PathVariable int id, @RequestBody Payroll p) {
        p.setId(id);
        service.update(p);
        return ResponseEntity.ok(Map.of(
            "message", "Payroll updated successfully",
            "netSalary", p.getNetSalary()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable int id) {
        service.delete(id);
        return ResponseEntity.ok(Map.of("message", "Payroll deleted successfully"));
    }

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        return Map.of("totalPayroll", service.totalPayroll());
    }
}
