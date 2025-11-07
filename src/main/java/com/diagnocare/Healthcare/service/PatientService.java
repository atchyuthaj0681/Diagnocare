package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.Appointment;
import com.diagnocare.Healthcare.entity.TestResult;
import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import com.diagnocare.Healthcare.entity.DiagnosticTest;
import com.diagnocare.Healthcare.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Transactional
public class PatientService {
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private TestResultRepository testResultRepository;
    
    @Autowired
    private DiagnosticCenterRepository diagnosticCenterRepository;
    
    @Autowired
    private DiagnosticTestRepository diagnosticTestRepository;
    
    // Patient Profile Management
    public Optional<Patient> getPatientByUserId(Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            return patientRepository.findByUser(user);
        }
        return Optional.empty();
    }
    
    public Patient updatePatientProfile(Long patientId, Patient updatedPatient) {
        return patientRepository.findById(patientId)
                .map(patient -> {
                    patient.setEmergencyContactName(updatedPatient.getEmergencyContactName());
                    patient.setEmergencyContactPhone(updatedPatient.getEmergencyContactPhone());
                    patient.setBloodGroup(updatedPatient.getBloodGroup());
                    patient.setMedicalHistory(updatedPatient.getMedicalHistory());
                    patient.setAllergies(updatedPatient.getAllergies());
                    patient.setCurrentMedications(updatedPatient.getCurrentMedications());
                    patient.setInsuranceProvider(updatedPatient.getInsuranceProvider());
                    patient.setInsurancePolicyNumber(updatedPatient.getInsurancePolicyNumber());
                    return patientRepository.save(patient);
                })
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));
    }
    
    // Appointment Management
    public List<Appointment> getPatientAppointments(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return appointmentRepository.findByPatient(patient);
    }
    
    public List<Appointment> getPatientUpcomingAppointments(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        return appointmentRepository.findByPatient(patient).stream()
                .filter(appointment -> appointment.getAppointmentDate().isAfter(LocalDateTime.now()))
                .toList();
    }
    
    public Appointment bookAppointment(Long patientId, Long doctorId, LocalDateTime appointmentDate, 
                                     String appointmentType, String symptoms) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(appointmentDate);
        appointment.setAppointmentType(appointmentType);
        appointment.setSymptoms(symptoms);
        appointment.setStatus(Appointment.AppointmentStatus.SCHEDULED);
        
        return appointmentRepository.save(appointment);
    }
    
    public Appointment cancelAppointment(Long appointmentId, String reason) {
        return appointmentRepository.findById(appointmentId)
                .map(appointment -> {
                    appointment.setStatus(Appointment.AppointmentStatus.CANCELLED);
                    appointment.setNotes(reason);
                    return appointmentRepository.save(appointment);
                })
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));
    }
    
    // Test Results Management
    public List<TestResult> getPatientTestResults(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return testResultRepository.findByPatientOrderByTestDateDesc(patient);
    }
    
    public List<TestResult> getPatientTestResultsByStatus(Long patientId, TestResult.TestStatus status) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return testResultRepository.findByPatientAndStatus(patient, status);
    }
    
    // Healthcare Services Discovery
    public List<Doctor> getAvailableDoctors() {
        return doctorRepository.findByIsAvailableTrue();
    }
    
    public List<Doctor> getDoctorsBySpecialization(String specialization) {
        return doctorRepository.findAvailableBySpecialization(specialization);
    }
    
    public List<DiagnosticCenter> getActiveDiagnosticCenters() {
        return diagnosticCenterRepository.findByIsActiveTrue();
    }
    
    public List<DiagnosticTest> getAvailableTests() {
        return diagnosticTestRepository.findByIsActiveTrue();
    }
    
    public List<DiagnosticTest> getTestsByCenter(Long centerId) {
        DiagnosticCenter center = diagnosticCenterRepository.findById(centerId)
                .orElseThrow(() -> new RuntimeException("Diagnostic Center not found"));
        return diagnosticTestRepository.findActiveByCenterId(center);
    }
    
    // Patient Statistics
    public Map<String, Object> getPatientStatistics(Long patientId) {
        Map<String, Object> stats = new HashMap<>();
        
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        List<Appointment> allAppointments = appointmentRepository.findByPatient(patient);
        List<TestResult> allTestResults = testResultRepository.findByPatient(patient);
        
        stats.put("totalAppointments", allAppointments.size());
        stats.put("scheduledAppointments", allAppointments.stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.SCHEDULED).count());
        stats.put("completedAppointments", allAppointments.stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.COMPLETED).count());
        
        stats.put("totalTestResults", allTestResults.size());
        stats.put("pendingResults", allTestResults.stream()
                .filter(r -> r.getStatus() == TestResult.TestStatus.PENDING).count());
        stats.put("completedResults", allTestResults.stream()
                .filter(r -> r.getStatus() == TestResult.TestStatus.COMPLETED).count());
        
        // Upcoming appointments
        LocalDateTime now = LocalDateTime.now();
        stats.put("upcomingAppointments", allAppointments.stream()
                .filter(a -> a.getAppointmentDate().isAfter(now)).count());
        
        // Recent appointments (last 30 days)
        LocalDateTime thirtyDaysAgo = now.minusDays(30);
        stats.put("recentAppointments", allAppointments.stream()
                .filter(a -> a.getAppointmentDate().isAfter(thirtyDaysAgo)).count());
        
        return stats;
    }
    
    // Health Packages and Offers
    public List<Map<String, Object>> getHealthPackages() {
        // This would typically come from a database, but for now, return static data
        return List.of(
                Map.of(
                        "id", 1L,
                        "name", "Basic Health Checkup",
                        "description", "Complete blood count, basic metabolic panel, lipid profile",
                        "price", 99.99,
                        "tests", List.of("CBC", "BMP", "Lipid Profile"),
                        "validity", "6 months"
                ),
                Map.of(
                        "id", 2L,
                        "name", "Comprehensive Health Package",
                        "description", "Full body checkup with advanced screening",
                        "price", 299.99,
                        "tests", List.of("CBC", "BMP", "Lipid Profile", "Thyroid Panel", "Liver Function", "ECG"),
                        "validity", "1 year"
                ),
                Map.of(
                        "id", 3L,
                        "name", "Diabetes Screening",
                        "description", "Specialized diabetes monitoring package",
                        "price", 79.99,
                        "tests", List.of("Fasting Glucose", "HbA1c", "Insulin Level"),
                        "validity", "3 months"
                )
        );
    }
    
    // Hospital Specialties
    public List<Map<String, Object>> getHospitalSpecialties() {
        // This would typically come from a database
        return List.of(
                Map.of(
                        "name", "Cardiology",
                        "description", "Heart and cardiovascular system care",
                        "icon", "fas fa-heartbeat",
                        "availableDoctors", doctorRepository.findAvailableBySpecialization("Cardiology").size()
                ),
                Map.of(
                        "name", "Neurology",
                        "description", "Brain and nervous system disorders",
                        "icon", "fas fa-brain",
                        "availableDoctors", doctorRepository.findAvailableBySpecialization("Neurology").size()
                ),
                Map.of(
                        "name", "Orthopedics",
                        "description", "Bone, joint, and muscle treatment",
                        "icon", "fas fa-bone",
                        "availableDoctors", doctorRepository.findAvailableBySpecialization("Orthopedics").size()
                ),
                Map.of(
                        "name", "Pediatrics",
                        "description", "Medical care for infants, children, and adolescents",
                        "icon", "fas fa-child",
                        "availableDoctors", doctorRepository.findAvailableBySpecialization("Pediatrics").size()
                ),
                Map.of(
                        "name", "Dermatology",
                        "description", "Skin, hair, and nail conditions",
                        "icon", "fas fa-hand-paper",
                        "availableDoctors", doctorRepository.findAvailableBySpecialization("Dermatology").size()
                )
        );
    }
}