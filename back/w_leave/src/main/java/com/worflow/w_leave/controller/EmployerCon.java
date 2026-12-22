package com.worflow.w_leave.controller;

import com.worflow.w_leave.model.Employer;
import com.worflow.w_leave.repository.EmployerRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/employer")
@CrossOrigin(origins = "http://localhost:4200")
public class EmployerCon {
    @Autowired
    private EmployerRepo repository;

    @Autowired
    private PasswordEncoder encoder;

    @GetMapping("/balance/{mat}")
    public Integer balance(@PathVariable String mat) {
        return repository.findByMatBoss(mat).getDaysLeft();
    }

    @PostMapping("/login")
    public ResponseEntity<Employer> loginUser(@RequestBody Map<String, String> loginRequest){
        Employer empr = repository.findByMatBoss(loginRequest.get("username"));
        if (empr == null || !encoder.matches(loginRequest.get("password"), empr.getPassBoss())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(empr);
    }
}