package com.worflow.w_leave.config;

import com.worflow.w_leave.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class PasswordSetup {
    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    CommandLineRunner hashOldPasswords(EmployeeRepo employees, EmployerRepo employers, PasswordEncoder encoder) {
        return args -> {
            employees.findAll().forEach(e -> {
                if (!e.getPassEmp().startsWith("$2")) {
                    e.setPassEmp(encoder.encode(e.getPassEmp()));
                    employees.save(e);
                }
            });
            employers.findAll().forEach(b -> {
                if (!b.getPassBoss().startsWith("$2")) {
                    b.setPassBoss(encoder.encode(b.getPassBoss()));
                    employers.save(b);
                }
            });
        };
    }
}