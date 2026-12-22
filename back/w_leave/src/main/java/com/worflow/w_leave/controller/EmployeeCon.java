package com.worflow.w_leave.controller;

import com.worflow.w_leave.model.Employee;
import com.worflow.w_leave.repository.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/employee")
@CrossOrigin(origins = "http://localhost:4200")
public class EmployeeCon {
    @Autowired
    private EmployeeRepo repository;

    @Autowired
    private PasswordEncoder encoder;

    @GetMapping("/balance/{mat}")
    public Integer balance(@PathVariable String mat) {
        return repository.findByMatEmp(mat).getDaysLeft();
    }

    @PostMapping("/login")
    public ResponseEntity<Employee> loginUser(@RequestBody Map<String, String> loginRequest){
        Employee emp = repository.findByMatEmp(loginRequest.get("username"));
        if (emp == null || !encoder.matches(loginRequest.get("password"), emp.getPassEmp())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(emp);
    }
}