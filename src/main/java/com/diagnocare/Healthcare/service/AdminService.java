package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.Appointment;
import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import com.diagnocare.Healthcare.entity.TestResult;
import com.diagnocare.Healthcare.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class AdminService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private DiagnosticCenterRepository diagnosticCenterRepository;
    
    @Autowired
    private DiagnosticTestRepository diagnosticTestRepository;
    
    @Autowired
    private TestResultRepository testResultRepository;
    
    // User Management
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    public List<User> getUsersByRole(User.Role role) {
        return userRepository.findByRole(role);
    }
    
    public User approveUser(Long userId) {
        return userRepository.findById(userId)
                .map(user -> {
                    user.setIsActive(true);
                    return userRepository.save(user);
                })
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
    }
    
    public User deactivateUser(Long userId) {
        return userRepository.findById(userId)
                .map(user -> {
                    user.setIsActive(false);
                    return userRepository.save(user);
                })
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
    }
    
    // Doctor Management
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }
    
    public Doctor approveDoctor(Long doctorId) {
        return doctorRepository.findById(doctorId)
                .map(doctor -> {
                    doctor.setIsAvailable(true);
                    doctor.getUser().setIsActive(true);
                    userRepository.save(doctor.getUser());
                    return doctorRepository.save(doctor);
                })
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
    }
    
    public Doctor rejectDoctor(Long doctorId) {
        return doctorRepository.findById(doctorId)
                .map(doctor -> {
                    doctor.setIsAvailable(false);
                    doctor.getUser().setIsActive(false);
                    userRepository.save(doctor.getUser());
                    return doctorRepository.save(doctor);
                })
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
    }
    
    // Patient Management
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }
    
    // Diagnostic Center Management
    public List<DiagnosticCenter> getAllDiagnosticCenters() {
        return diagnosticCenterRepository.findAll();
    }
    
    public DiagnosticCenter approveDiagnosticCenter(Long centerId) {
        return diagnosticCenterRepository.findById(centerId)
                .map(center -> {
                    center.setIsActive(true);
                    return diagnosticCenterRepository.save(center);
                })
                .orElseThrow(() -> new RuntimeException("Diagnostic Center not found with id: " + centerId));
    }
    
    // System Statistics
    public Map<String, Object> getSystemStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        // User Statistics
        stats.put("totalUsers", userRepository.count());
        stats.put("totalPatients", userRepository.countByRole(User.Role.PATIENT));
        stats.put("totalDoctors", userRepository.countByRole(User.Role.DOCTOR));
        stats.put("totalAdmins", userRepository.countByRole(User.Role.ADMIN));
        stats.put("totalDiagnosticAdmins", userRepository.countByRole(User.Role.DIAGNOSTIC_CENTER_ADMIN));
        stats.put("activeUsers", userRepository.findByIsActiveTrue().size());
        
        // Doctor Statistics
        stats.put("availableDoctors", doctorRepository.countAvailableDoctors());
        
        // Appointment Statistics
        stats.put("totalAppointments", appointmentRepository.count());
        stats.put("scheduledAppointments", appointmentRepository.countByStatus(Appointment.AppointmentStatus.SCHEDULED));
        stats.put("confirmedAppointments", appointmentRepository.countByStatus(Appointment.AppointmentStatus.CONFIRMED));
        stats.put("completedAppointments", appointmentRepository.countByStatus(Appointment.AppointmentStatus.COMPLETED));
        stats.put("cancelledAppointments", appointmentRepository.countByStatus(Appointment.AppointmentStatus.CANCELLED));
        
        // Diagnostic Statistics
        stats.put("totalDiagnosticCenters", diagnosticCenterRepository.count());
        stats.put("activeDiagnosticCenters", diagnosticCenterRepository.countActiveCenters());
        stats.put("totalDiagnosticTests", diagnosticTestRepository.count());
        stats.put("activeDiagnosticTests", diagnosticTestRepository.countActiveTests());
        
        // Test Result Statistics
        stats.put("totalTestResults", testResultRepository.count());
        stats.put("pendingTestResults", testResultRepository.countByStatus(TestResult.TestStatus.PENDING));
        stats.put("completedTestResults", testResultRepository.countByStatus(TestResult.TestStatus.COMPLETED));
        stats.put("deliveredTestResults", testResultRepository.countByStatus(TestResult.TestStatus.DELIVERED));
        
        return stats;
    }
    
    // Recent Activities
    public Map<String, Object> getRecentActivities() {
        Map<String, Object> activities = new HashMap<>();
        
        // Recent appointments (last 7 days)
        LocalDateTime weekAgo = LocalDateTime.now().minusDays(7);
        activities.put("recentAppointments", appointmentRepository.findByAppointmentDateBetween(weekAgo, LocalDateTime.now()));
        
        // Recent test results (last 7 days)
        activities.put("recentTestResults", testResultRepository.findByTestDateBetween(weekAgo, LocalDateTime.now()));
        
        // Upcoming appointments (next 7 days)
        LocalDateTime weekFromNow = LocalDateTime.now().plusDays(7);
        activities.put("upcomingAppointments", appointmentRepository.findByAppointmentDateBetween(LocalDateTime.now(), weekFromNow));
        
        return activities;
    }
    
    // System Reports
    public Map<String, Object> getMonthlyReport() {
        Map<String, Object> report = new HashMap<>();
        
        LocalDateTime monthStart = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        LocalDateTime monthEnd = LocalDateTime.now();
        
        // Monthly appointments
        List<Appointment> monthlyAppointments = appointmentRepository.findByAppointmentDateBetween(monthStart, monthEnd);
        report.put("monthlyAppointments", monthlyAppointments.size());
        report.put("monthlyCompletedAppointments", 
                monthlyAppointments.stream().filter(a -> a.getStatus() == Appointment.AppointmentStatus.COMPLETED).count());
        
        // Monthly test results
        List<TestResult> monthlyTestResults = testResultRepository.findByTestDateBetween(monthStart, monthEnd);
        report.put("monthlyTestResults", monthlyTestResults.size());
        report.put("monthlyCompletedTests", 
                monthlyTestResults.stream().filter(t -> t.getStatus() == TestResult.TestStatus.COMPLETED).count());
        
        return report;
    }
    
    // User Activity Management
    public List<User> getPendingUserApprovals() {
        return userRepository.findAll().stream()
                .filter(user -> !user.getIsActive() && user.getRole() != User.Role.ADMIN)
                .toList();
    }
    
    public List<Doctor> getPendingDoctorApprovals() {
        return doctorRepository.findAll().stream()
                .filter(doctor -> !doctor.getIsAvailable())
                .toList();
    }
}