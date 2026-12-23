package com.worflow.w_leave.controller;

import com.worflow.w_leave.model.WLeave;
import com.worflow.w_leave.repository.WLeaveRepo;
import com.worflow.w_leave.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.*;

@RestController
@RequestMapping("/WLeave")
public class WLeaveCon {
    @Autowired private WLeaveRepo repository;
    @Autowired private LeaveService service;

    @PostMapping("/leave-form")
    public WLeave insert(@RequestBody WLeave leave, Principal user) {
        leave.setMatEmp(user.getName());
        return service.create(leave);
    }

    @PostMapping("/fetch")
    public List<WLeave> fetch(Principal user) {
        return repository.findByMatEmp(user.getName());
    }

    @PostMapping("/status-check")
    public WLeave status(Principal user) {
        return repository.findTopByMatEmpOrderByCreationDateDesc(user.getName());
    }

    @PostMapping("/notification")
    public List<WLeave> pending(Principal user) {
        return repository.findByMatBossAndLeaveStatus(user.getName(), "Pending");
    }

    @PostMapping("/notifcard")
    public WLeave decide(@RequestBody Map<String, String> body, Principal user) {
        return service.decide(body.get("matEmp"), user.getName(), body.get("leaveStatus"));
    }
}