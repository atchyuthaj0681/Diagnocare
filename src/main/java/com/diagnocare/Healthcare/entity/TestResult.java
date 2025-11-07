package com.diagnocare.Healthcare.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "test_results")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TestResult {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @com.fasterxml.jackson.annotation.JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private User patient;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "diagnostic_test_id", nullable = false)
    private DiagnosticTest diagnosticTest;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "diagnostic_center_id", nullable = false)
    private DiagnosticCenter diagnosticCenter;
    
    @Column(name = "test_date", nullable = false)
    private LocalDateTime testDate;
    
    @Column(name = "result_data", columnDefinition = "TEXT")
    private String resultData;
    
    @Column(name = "normal_range")
    private String normalRange;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TestStatus status;
    
    @Column(name = "technician_notes")
    private String technicianNotes;
    
    @Column(name = "doctor_notes")
    private String doctorNotes;
    
    @Column(name = "report_file_path")
    private String reportFilePath;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    public enum TestStatus {
        PENDING, IN_PROGRESS, COMPLETED, REVIEWED, DELIVERED
    }
}