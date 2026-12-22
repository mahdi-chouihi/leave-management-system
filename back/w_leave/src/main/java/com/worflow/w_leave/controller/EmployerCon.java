
package com.worflow.w_leave.controller;
import com.worflow.w_leave.model.Employer;
import com.worflow.w_leave.repository.EmployerRepo;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/employer")
@CrossOrigin( origins = "http://localhost:4200")
public class EmployerCon {
    @Autowired
    private EmployerRepo repository;
    @PostMapping("/login")
    public ResponseEntity<Employer> loginUser(@RequestBody Map<String, String> loginRequest){
        Employer empr = repository.findByMatBoss(loginRequest.get("username"));
        if (empr == null || !empr.getPassBoss().equals(loginRequest.get("password"))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(empr);
    }


}



