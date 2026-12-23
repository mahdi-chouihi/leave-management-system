package com.worflow.w_leave.controller;

import com.worflow.w_leave.model.Employer;
import com.worflow.w_leave.repository.EmployerRepo;
import com.worflow.w_leave.service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/employer")
public class EmployerCon {
    @Autowired private EmployerRepo repository;
    @Autowired private PasswordEncoder encoder;
    @Autowired private TokenService tokens;

    @GetMapping("/balance/{mat}")
    public ResponseEntity<Integer> balance(@PathVariable String mat, Principal user) {
        if (!user.getName().equals(mat)) return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        return ResponseEntity.ok(repository.findByMatBoss(mat).getDaysLeft());
    }

    @PostMapping("/login")
    public ResponseEntity<Employer> loginUser(@RequestBody Map<String, String> request) {
        Employer boss = repository.findByMatBoss(request.get("username"));
        if (boss == null || !encoder.matches(request.get("password"), boss.getPassBoss())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        boss.setToken(tokens.create(boss.getMatBoss(), "MANAGER"));
        return ResponseEntity.ok(boss);
    }
}