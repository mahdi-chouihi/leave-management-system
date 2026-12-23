package com.worflow.w_leave.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "employer")
@Data
@NoArgsConstructor
public class Employer {
    @Id
    @Column(name = "mat_boss", nullable = false, length = 9)
    private String matBoss;

    @Column(name = "fname_boss", nullable = false, length = 30)
    private String fnameBoss;

    @Column(name = "lname_boss", nullable = false, length = 30)
    private String lnameBoss;

    @JsonIgnore
    @Column(name = "pass_boss", nullable = false, length = 100)
    private String passBoss;

    @Column(name = "days_left")
    private Integer daysLeft;

    @Transient
    private String token;
}