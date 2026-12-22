package com.worflow.w_leave.service;

import com.worflow.w_leave.model.WLeave;
import com.worflow.w_leave.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.time.*;
import java.time.temporal.ChronoUnit;

@Service
public class LeaveService {
    private final WLeaveRepo leaves;
    private final EmployeeRepo employees;
    private final EmployerRepo employers;

    public LeaveService(WLeaveRepo leaves, EmployeeRepo employees, EmployerRepo employers) {
        this.leaves = leaves;
        this.employees = employees;
        this.employers = employers;
    }

    @Transactional
    public WLeave create(WLeave request) {
        LocalDate start = request.getStartLeave(), end = request.getEndLeave();
        if (start == null || end == null || end.isBefore(start)) fail("Invalid dates");
        if (start.isBefore(LocalDate.now().plusDays(2))) fail("2 days notice required");

        String mat = request.getMatEmp();
        var emp = employees.findByMatEmp(mat);
        var boss = emp == null ? employers.findByMatBoss(mat) : null;
        if (emp == null && boss == null) fail("Unknown user");
        int balance = emp != null ? emp.getDaysLeft() : boss.getDaysLeft();

        for (WLeave old : leaves.findByMatEmp(mat)) {
            if ("Pending".equalsIgnoreCase(old.getLeaveStatus())) {
                leaves.delete(old);
            } else if (!"Denied".equalsIgnoreCase(old.getLeaveStatus())
                    && !start.isAfter(old.getEndLeave()) && !end.isBefore(old.getStartLeave())) {
                fail("Dates overlap another leave");
            }
        }

        int remaining = balance - days(start, end);
        if (remaining < 0) fail("Not enough days left");

        if (emp != null) {
            request.setMatBoss(emp.getMatBoss());
            request.setLeaveStatus("Pending");
            request.setDaysLeft(balance);
        } else {
            boss.setDaysLeft(remaining);
            employers.save(boss);
            request.setMatBoss(null);
            request.setLeaveStatus("Approved");
            request.setDaysLeft(remaining);
        }
        request.setCreationDate(LocalDateTime.now());
        return leaves.save(request);
    }
    @Transactional
    public WLeave decide(String matEmp, String matBoss, String status) {
        if (!"Approved".equals(status) && !"Denied".equals(status)) fail("Invalid status");

        WLeave leave = leaves.findByMatBossAndMatEmpAndLeaveStatus(matBoss, matEmp, "Pending");
        if (leave == null) fail("No pending request found");

        if ("Approved".equals(status)) {
            var emp = employees.findByMatEmp(matEmp);
            int remaining = emp.getDaysLeft() - days(leave.getStartLeave(), leave.getEndLeave());
            if (remaining < 0) fail("Not enough days left");
            emp.setDaysLeft(remaining);
            employees.save(emp);
            leave.setDaysLeft(remaining);
        }

        leave.setLeaveStatus(status);
        return leaves.save(leave);
    }
    private int days(LocalDate start, LocalDate end) {
        return (int) ChronoUnit.DAYS.between(start, end) + 1;
    }

    private void fail(String message) {
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}