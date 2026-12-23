package com.worflow.w_leave.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "employee")
@Data
@NoArgsConstructor
public class Employee {
    @Id
    @Column(name = "mat_emp", nullable = false, length = 9)
    private String matEmp;

    @Column(name = "fname_emp", nullable = false, length = 30)
    private String fnameEmp;

    @Column(name = "lname_emp", nullable = false, length = 30)
    private String lnameEmp;

    @JsonIgnore
    @Column(name = "pass_emp", nullable = false, length = 100)
    private String passEmp;

    @JoinColumn(name = "mat_boss", nullable = false)
    private String matBoss;

    @Column(name = "days_left")
    private Integer daysLeft;

    @Transient
    private String token;
}