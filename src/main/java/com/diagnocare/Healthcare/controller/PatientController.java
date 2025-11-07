package com.diagnocare.Healthcare.controller;

import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.Appointment;
import com.diagnocare.Healthcare.entity.TestResult;
import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import com.diagnocare.Healthcare.entity.DiagnosticTest;
import com.diagnocare.Healthcare.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/patient")
@PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN') or hasRole('DOCTOR')")
public class PatientController {
    
    @Autowired
    private PatientService patientService;
    
    // Patient Profile Management
    @GetMapping("/profile/{userId}")
    public ResponseEntity<?> getPatientProfile(@PathVariable Long userId) {
        try {
            Patient patient = patientService.getPatientByUserId(userId)
                    .orElseThrow(() -> new RuntimeException("Patient profile not found"));
            return ResponseEntity.ok(patient);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/profile/{patientId}")
    @PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN')")
    public ResponseEntity<?> updatePatientProfile(@PathVariable Long patientId, @RequestBody Patient updatedPatient) {
        try {
            Patient patient = patientService.updatePatientProfile(patientId, updatedPatient);
            return ResponseEntity.ok(patient);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    // Appointment Management
    @GetMapping("/{patientId}/appointments")
    public ResponseEntity<List<Appointment>> getPatientAppointments(@PathVariable Long patientId) {
        List<Appointment> appointments = patientService.getPatientAppointments(patientId);
        return ResponseEntity.ok(appointments);
    }
    
    @GetMapping("/{patientId}/appointments/upcoming")
    public ResponseEntity<List<Appointment>> getPatientUpcomingAppointments(@PathVariable Long patientId) {
        List<Appointment> appointments = patientService.getPatientUpcomingAppointments(patientId);
        return ResponseEntity.ok(appointments);
    }
    
    @PostMapping("/{patientId}/appointments/book")
    @PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN')")
    public ResponseEntity<?> bookAppointment(
            @PathVariable Long patientId,
            @RequestParam Long doctorId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime appointmentDate,
            @RequestParam String appointmentType,
            @RequestParam String symptoms) {
        try {
            Appointment appointment = patientService.bookAppointment(patientId, doctorId, appointmentDate, appointmentType, symptoms);
            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/appointments/{appointmentId}/cancel")
    @PreAuthorize("hasRole('PATIENT') or hasRole('ADMIN')")
    public ResponseEntity<?> cancelAppointment(@PathVariable Long appointmentId, @RequestParam String reason) {
        try {
            Appointment appointment = patientService.cancelAppointment(appointmentId, reason);
            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    // Test Results Management
    @GetMapping("/{patientId}/test-results")
    public ResponseEntity<List<TestResult>> getPatientTestResults(@PathVariable Long patientId) {
        List<TestResult> testResults = patientService.getPatientTestResults(patientId);
        return ResponseEntity.ok(testResults);
    }
    
    @GetMapping("/{patientId}/test-results/status/{status}")
    public ResponseEntity<List<TestResult>> getPatientTestResultsByStatus(
            @PathVariable Long patientId, 
            @PathVariable TestResult.TestStatus status) {
        List<TestResult> testResults = patientService.getPatientTestResultsByStatus(patientId, status);
        return ResponseEntity.ok(testResults);
    }
    
    // Healthcare Services Discovery
    @GetMapping("/doctors/available")
    public ResponseEntity<List<Doctor>> getAvailableDoctors() {
        List<Doctor> doctors = patientService.getAvailableDoctors();
        return ResponseEntity.ok(doctors);
    }
    
    @GetMapping("/doctors/specialization/{specialization}")
    public ResponseEntity<List<Doctor>> getDoctorsBySpecialization(@PathVariable String specialization) {
        List<Doctor> doctors = patientService.getDoctorsBySpecialization(specialization);
        return ResponseEntity.ok(doctors);
    }
    
    @GetMapping("/diagnostic-centers/active")
    public ResponseEntity<List<DiagnosticCenter>> getActiveDiagnosticCenters() {
        List<DiagnosticCenter> centers = patientService.getActiveDiagnosticCenters();
        return ResponseEntity.ok(centers);
    }
    
    @GetMapping("/tests/available")
    public ResponseEntity<List<DiagnosticTest>> getAvailableTests() {
        List<DiagnosticTest> tests = patientService.getAvailableTests();
        return ResponseEntity.ok(tests);
    }
    
    @GetMapping("/tests/center/{centerId}")
    public ResponseEntity<List<DiagnosticTest>> getTestsByCenter(@PathVariable Long centerId) {
        List<DiagnosticTest> tests = patientService.getTestsByCenter(centerId);
        return ResponseEntity.ok(tests);
    }
    
    // Patient Statistics
    @GetMapping("/{patientId}/statistics")
    public ResponseEntity<Map<String, Object>> getPatientStatistics(@PathVariable Long patientId) {
        Map<String, Object> stats = patientService.getPatientStatistics(patientId);
        return ResponseEntity.ok(stats);
    }
    
    // Health Packages and Hospital Services
    @GetMapping("/health-packages")
    public ResponseEntity<List<Map<String, Object>>> getHealthPackages() {
        List<Map<String, Object>> packages = patientService.getHealthPackages();
        return ResponseEntity.ok(packages);
    }
    
    @GetMapping("/hospital-specialties")
    public ResponseEntity<List<Map<String, Object>>> getHospitalSpecialties() {
        List<Map<String, Object>> specialties = patientService.getHospitalSpecialties();
        return ResponseEntity.ok(specialties);
    }
}