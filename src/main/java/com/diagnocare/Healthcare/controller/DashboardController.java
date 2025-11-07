package com.diagnocare.Healthcare.controller;

import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.Appointment;
import com.diagnocare.Healthcare.entity.TestResult;
import com.diagnocare.Healthcare.service.UserService;
import com.diagnocare.Healthcare.service.AppointmentService;
import com.diagnocare.Healthcare.service.DiagnosticService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private AppointmentService appointmentService;
    
    @Autowired
    private DiagnosticService diagnosticService;
    
    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // User statistics
        stats.put("totalPatients", userService.getUserCountByRole(User.Role.PATIENT));
        stats.put("totalDoctors", userService.getUserCountByRole(User.Role.DOCTOR));
        stats.put("totalAdmins", userService.getUserCountByRole(User.Role.ADMIN));
        stats.put("totalDiagnosticAdmins", userService.getUserCountByRole(User.Role.DIAGNOSTIC_CENTER_ADMIN));
        
        // Appointment statistics
        stats.put("scheduledAppointments", appointmentService.getAppointmentCountByStatus(Appointment.AppointmentStatus.SCHEDULED));
        stats.put("confirmedAppointments", appointmentService.getAppointmentCountByStatus(Appointment.AppointmentStatus.CONFIRMED));
        stats.put("completedAppointments", appointmentService.getAppointmentCountByStatus(Appointment.AppointmentStatus.COMPLETED));
        stats.put("cancelledAppointments", appointmentService.getAppointmentCountByStatus(Appointment.AppointmentStatus.CANCELLED));
        
        // Diagnostic statistics
        stats.put("activeDiagnosticCenters", diagnosticService.getActiveCentersCount());
        stats.put("activeDiagnosticTests", diagnosticService.getActiveTestsCount());
        stats.put("pendingTestResults", diagnosticService.getTestResultCountByStatus(TestResult.TestStatus.PENDING));
        stats.put("completedTestResults", diagnosticService.getTestResultCountByStatus(TestResult.TestStatus.COMPLETED));
        stats.put("deliveredTestResults", diagnosticService.getTestResultCountByStatus(TestResult.TestStatus.DELIVERED));
        
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/patient-stats/{patientId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR') or hasRole('PATIENT')")
    public ResponseEntity<Map<String, Object>> getPatientStats(@PathVariable Long patientId) {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalAppointments", appointmentService.getAppointmentsByPatient(patientId).size());
        stats.put("scheduledAppointments", appointmentService.getAppointmentsByPatient(patientId).stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.SCHEDULED).count());
        stats.put("completedAppointments", appointmentService.getAppointmentsByPatient(patientId).stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.COMPLETED).count());
        
        stats.put("totalTestResults", diagnosticService.getTestResultsByPatient(patientId).size());
        stats.put("pendingResults", diagnosticService.getTestResultsByPatient(patientId).stream()
                .filter(r -> r.getStatus() == TestResult.TestStatus.PENDING).count());
        stats.put("completedResults", diagnosticService.getTestResultsByPatient(patientId).stream()
                .filter(r -> r.getStatus() == TestResult.TestStatus.COMPLETED).count());
        
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/doctor-stats/{doctorId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public ResponseEntity<Map<String, Object>> getDoctorStats(@PathVariable Long doctorId) {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalAppointments", appointmentService.getAppointmentsByDoctor(doctorId).size());
        stats.put("scheduledAppointments", appointmentService.getAppointmentsByDoctor(doctorId).stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.SCHEDULED).count());
        stats.put("completedAppointments", appointmentService.getAppointmentsByDoctor(doctorId).stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.COMPLETED).count());
        stats.put("todayAppointments", appointmentService.getAppointmentsByDoctor(doctorId).stream()
                .filter(a -> a.getAppointmentDate().toLocalDate().equals(java.time.LocalDate.now())).count());
        
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/diagnostic-center-stats/{centerId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DIAGNOSTIC_CENTER_ADMIN')")
    public ResponseEntity<Map<String, Object>> getDiagnosticCenterStats(@PathVariable Long centerId) {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalTests", diagnosticService.getDiagnosticTestsByCenter(centerId).size());
        stats.put("activeTests", diagnosticService.getActiveDiagnosticTestsByCenter(centerId).size());
        stats.put("totalResults", diagnosticService.getTestResultsByDiagnosticCenter(centerId).size());
        stats.put("pendingResults", diagnosticService.getTestResultsByDiagnosticCenter(centerId).stream()
                .filter(r -> r.getStatus() == TestResult.TestStatus.PENDING).count());
        stats.put("completedResults", diagnosticService.getTestResultsByDiagnosticCenter(centerId).stream()
                .filter(r -> r.getStatus() == TestResult.TestStatus.COMPLETED).count());
        
        return ResponseEntity.ok(stats);
    }
}