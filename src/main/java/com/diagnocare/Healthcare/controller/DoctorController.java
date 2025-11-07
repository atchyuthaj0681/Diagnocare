package com.diagnocare.Healthcare.controller;

import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.Appointment;
import com.diagnocare.Healthcare.entity.TestResult;
import com.diagnocare.Healthcare.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/doctor")
@PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
public class DoctorController {
    
    @Autowired
    private DoctorService doctorService;
    
    // Doctor Profile Management
    @GetMapping("/profile/{userId}")
    public ResponseEntity<?> getDoctorProfile(@PathVariable Long userId) {
        try {
            Doctor doctor = doctorService.getDoctorByUserId(userId)
                    .orElseThrow(() -> new RuntimeException("Doctor profile not found"));
            return ResponseEntity.ok(doctor);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/profile/{doctorId}")
    public ResponseEntity<?> updateDoctorProfile(@PathVariable Long doctorId, @RequestBody Doctor updatedDoctor) {
        try {
            Doctor doctor = doctorService.updateDoctorProfile(doctorId, updatedDoctor);
            return ResponseEntity.ok(doctor);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    // Appointment Management
    @GetMapping("/{doctorId}/appointments")
    public ResponseEntity<List<Appointment>> getDoctorAppointments(@PathVariable Long doctorId) {
        List<Appointment> appointments = doctorService.getDoctorAppointments(doctorId);
        return ResponseEntity.ok(appointments);
    }
    
    @GetMapping("/{doctorId}/appointments/status/{status}")
    public ResponseEntity<List<Appointment>> getDoctorAppointmentsByStatus(
            @PathVariable Long doctorId, 
            @PathVariable Appointment.AppointmentStatus status) {
        List<Appointment> appointments = doctorService.getDoctorAppointmentsByStatus(doctorId, status);
        return ResponseEntity.ok(appointments);
    }
    
    @GetMapping("/{doctorId}/appointments/today")
    public ResponseEntity<List<Appointment>> getDoctorTodayAppointments(@PathVariable Long doctorId) {
        List<Appointment> appointments = doctorService.getDoctorTodayAppointments(doctorId);
        return ResponseEntity.ok(appointments);
    }
    
    @GetMapping("/{doctorId}/appointments/upcoming")
    public ResponseEntity<List<Appointment>> getDoctorUpcomingAppointments(@PathVariable Long doctorId) {
        List<Appointment> appointments = doctorService.getDoctorUpcomingAppointments(doctorId);
        return ResponseEntity.ok(appointments);
    }
    
    @PutMapping("/appointments/{appointmentId}/approve")
    public ResponseEntity<?> approveAppointment(@PathVariable Long appointmentId) {
        try {
            Appointment appointment = doctorService.approveAppointment(appointmentId);
            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/appointments/{appointmentId}/reject")
    public ResponseEntity<?> rejectAppointment(@PathVariable Long appointmentId, @RequestParam String reason) {
        try {
            Appointment appointment = doctorService.rejectAppointment(appointmentId, reason);
            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/appointments/{appointmentId}/complete")
    public ResponseEntity<?> completeAppointment(
            @PathVariable Long appointmentId,
            @RequestParam String diagnosis,
            @RequestParam String prescription,
            @RequestParam String notes) {
        try {
            Appointment appointment = doctorService.completeAppointment(appointmentId, diagnosis, prescription, notes);
            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    // Patient Management
    @GetMapping("/{doctorId}/patients")
    public ResponseEntity<List<Patient>> getDoctorPatients(@PathVariable Long doctorId) {
        List<Patient> patients = doctorService.getDoctorPatients(doctorId);
        return ResponseEntity.ok(patients);
    }
    
    @GetMapping("/patients/{patientId}/test-results")
    public ResponseEntity<List<TestResult>> getPatientTestResults(@PathVariable Long patientId) {
        List<TestResult> testResults = doctorService.getPatientTestResults(patientId);
        return ResponseEntity.ok(testResults);
    }
    
    // Doctor Statistics
    @GetMapping("/{doctorId}/statistics")
    public ResponseEntity<Map<String, Object>> getDoctorStatistics(@PathVariable Long doctorId) {
        Map<String, Object> stats = doctorService.getDoctorStatistics(doctorId);
        return ResponseEntity.ok(stats);
    }
    
    // Availability Management
    @PutMapping("/{doctorId}/availability")
    public ResponseEntity<?> updateAvailability(@PathVariable Long doctorId, @RequestParam boolean isAvailable) {
        try {
            doctorService.updateAvailability(doctorId, isAvailable);
            return ResponseEntity.ok("Availability updated successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}