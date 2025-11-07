package com.diagnocare.Healthcare.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "doctors")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Doctor {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Column(name = "license_number", unique = true, nullable = false)
    private String licenseNumber;
    
    @Column(nullable = true) // Allow null during initial registration
    private String specialization;
    
    @Column(name = "years_of_experience", nullable = true)
    private Integer yearsOfExperience;
    
    @Column(nullable = true)
    private String qualification;
    
    @Column(name = "consultation_fee", nullable = true)
    private Double consultationFee;
    
    @Column(name = "available_days", nullable = true)
    private String availableDays;
    
    @Column(name = "available_hours", nullable = true)
    private String availableHours;
    
    @Column(name = "hospital_affiliation", nullable = true)
    private String hospitalAffiliation;
    
    @Column(name = "is_available", nullable = true)
    private Boolean isAvailable = false; // Default to false until profile is completed
    
    @Column(nullable = true)
    private String biography;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}