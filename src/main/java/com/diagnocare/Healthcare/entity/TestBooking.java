package com.diagnocare.Healthcare.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.time.LocalDate;
import java.math.BigDecimal;

@Entity
@Table(name = "test_bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TestBooking {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @com.fasterxml.jackson.annotation.JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id")
    private User patient;
    
    @Column(name = "patient_name", nullable = false)
    private String patientName;
    
    @Column(name = "patient_email", nullable = false)
    private String patientEmail;
    
    @Column(name = "patient_phone", nullable = false)
    private String patientPhone;
    
    @Column(name = "patient_age")
    private Integer patientAge;
    
    @Column(name = "patient_gender")
    private String patientGender;
    
    @Column(name = "test_name", nullable = false)
    private String testName;
    
    @Column(name = "test_category")
    private String testCategory; // Pathology, Radiology, Cardiology, Package
    
    @Column(name = "test_price")
    private BigDecimal testPrice;
    
    @Column(name = "appointment_date")
    private LocalDate appointmentDate;
    
    @Column(name = "appointment_time")
    private String appointmentTime;
    
    @Column(name = "lab_name")
    private String labName;
    
    @Column(name = "lab_address")
    private String labAddress;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingStatus status = BookingStatus.PENDING;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "collection_type")
    private CollectionType collectionType = CollectionType.LAB_VISIT;
    
    @Column(name = "home_address")
    private String homeAddress;
    
    @Column(name = "special_instructions")
    private String specialInstructions;
    
    @Column(name = "fasting_required")
    private Boolean fastingRequired = false;
    
    @Column(name = "report_delivery_method")
    private String reportDeliveryMethod = "Email";
    
    @Column(name = "total_amount")
    private BigDecimal totalAmount;
    
    @Column(name = "payment_status")
    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;
    
    @Column(name = "booking_reference")
    private String bookingReference;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    public enum BookingStatus {
        PENDING, CONFIRMED, SAMPLE_COLLECTED, IN_PROCESS, COMPLETED, CANCELLED
    }
    
    public enum CollectionType {
        LAB_VISIT, HOME_COLLECTION
    }
    
    public enum PaymentStatus {
        PENDING, PAID, FAILED, REFUNDED
    }
}