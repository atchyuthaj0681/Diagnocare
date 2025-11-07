package com.diagnocare.Healthcare.controller;

import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import com.diagnocare.Healthcare.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    
    @Autowired
    private AdminService adminService;
    
    // User Management Endpoints
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = adminService.getAllUsers();
        return ResponseEntity.ok(users);
    }
    
    @GetMapping("/users/role/{role}")
    public ResponseEntity<List<User>> getUsersByRole(@PathVariable User.Role role) {
        List<User> users = adminService.getUsersByRole(role);
        return ResponseEntity.ok(users);
    }
    
    @GetMapping("/users/pending-approvals")
    public ResponseEntity<List<User>> getPendingUserApprovals() {
        List<User> pendingUsers = adminService.getPendingUserApprovals();
        return ResponseEntity.ok(pendingUsers);
    }
    
    @PutMapping("/users/{userId}/approve")
    public ResponseEntity<?> approveUser(@PathVariable Long userId) {
        try {
            User user = adminService.approveUser(userId);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/users/{userId}/deactivate")
    public ResponseEntity<?> deactivateUser(@PathVariable Long userId) {
        try {
            User user = adminService.deactivateUser(userId);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    // Doctor Management Endpoints
    @GetMapping("/doctors")
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        List<Doctor> doctors = adminService.getAllDoctors();
        return ResponseEntity.ok(doctors);
    }
    
    @GetMapping("/doctors/pending-approvals")
    public ResponseEntity<List<Doctor>> getPendingDoctorApprovals() {
        List<Doctor> pendingDoctors = adminService.getPendingDoctorApprovals();
        return ResponseEntity.ok(pendingDoctors);
    }
    
    @PutMapping("/doctors/{doctorId}/approve")
    public ResponseEntity<?> approveDoctor(@PathVariable Long doctorId) {
        try {
            Doctor doctor = adminService.approveDoctor(doctorId);
            return ResponseEntity.ok(doctor);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/doctors/{doctorId}/reject")
    public ResponseEntity<?> rejectDoctor(@PathVariable Long doctorId) {
        try {
            Doctor doctor = adminService.rejectDoctor(doctorId);
            return ResponseEntity.ok(doctor);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    // Patient Management Endpoints
    @GetMapping("/patients")
    public ResponseEntity<List<Patient>> getAllPatients() {
        List<Patient> patients = adminService.getAllPatients();
        return ResponseEntity.ok(patients);
    }
    
    // Diagnostic Center Management Endpoints
    @GetMapping("/diagnostic-centers")
    public ResponseEntity<List<DiagnosticCenter>> getAllDiagnosticCenters() {
        List<DiagnosticCenter> centers = adminService.getAllDiagnosticCenters();
        return ResponseEntity.ok(centers);
    }
    
    @PutMapping("/diagnostic-centers/{centerId}/approve")
    public ResponseEntity<?> approveDiagnosticCenter(@PathVariable Long centerId) {
        try {
            DiagnosticCenter center = adminService.approveDiagnosticCenter(centerId);
            return ResponseEntity.ok(center);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    // Statistics and Reports Endpoints
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getSystemStatistics() {
        Map<String, Object> stats = adminService.getSystemStatistics();
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/recent-activities")
    public ResponseEntity<Map<String, Object>> getRecentActivities() {
        Map<String, Object> activities = adminService.getRecentActivities();
        return ResponseEntity.ok(activities);
    }
    
    @GetMapping("/monthly-report")
    public ResponseEntity<Map<String, Object>> getMonthlyReport() {
        Map<String, Object> report = adminService.getMonthlyReport();
        return ResponseEntity.ok(report);
    }
}