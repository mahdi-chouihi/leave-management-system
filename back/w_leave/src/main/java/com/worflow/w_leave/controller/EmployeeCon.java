package com.worflow.w_leave.controller;

import com.worflow.w_leave.model.Employee;
import com.worflow.w_leave.repository.EmployeeRepo;
import com.worflow.w_leave.service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/employee")
public class EmployeeCon {
    @Autowired private EmployeeRepo repository;
    @Autowired private PasswordEncoder encoder;
    @Autowired private TokenService tokens;

    @GetMapping("/balance/{mat}")
    public ResponseEntity<Integer> balance(@PathVariable String mat, Principal user) {
        if (!user.getName().equals(mat)) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        return ResponseEntity.ok(repository.findByMatEmp(mat).getDaysLeft());
    }

    @PostMapping("/login")
    public ResponseEntity<Employee> loginUser(@RequestBody Map<String, String> request) {
        Employee emp = repository.findByMatEmp(request.get("username"));
        if (emp == null || !encoder.matches(request.get("password"), emp.getPassEmp())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        emp.setToken(tokens.create(emp.getMatEmp(), "EMPLOYEE"));
        return ResponseEntity.ok(emp);
    }
}