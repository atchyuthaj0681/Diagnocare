package com.diagnocare.Healthcare.config;

import com.diagnocare.Healthcare.entity.*;
import com.diagnocare.Healthcare.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private DiagnosticCenterRepository diagnosticCenterRepository;
    
    @Autowired
    private DiagnosticTestRepository diagnosticTestRepository;
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    

    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            initializeData();
        }
    }
    
    private void initializeData() {
        // Create Admin User
        User admin = new User();
        admin.setUsername("admin");
        admin.setEmail("admin@healthcare.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setFirstName("System");
        admin.setLastName("Administrator");
        admin.setPhoneNumber("+1234567890");
        admin.setRole(User.Role.ADMIN);
        admin.setGender(User.Gender.OTHER);
        admin.setIsActive(true);
        userRepository.save(admin);
        
        // Create Sample Doctors
        User doctorUser1 = createUser("doctor", "doctor@healthcare.com", "doctor123", 
                "Dr. John", "Smith", "+1234567891", User.Role.DOCTOR, User.Gender.MALE);
        createDoctor(doctorUser1, "MD001", "Cardiology", 10, 
                "MD, FACC", 150.0, "Mon-Fri", "9:00 AM - 5:00 PM", "City General Hospital");
        
        User doctorUser2 = createUser("drsarah", "sarah@healthcare.com", "doctor123", 
                "Dr. Sarah", "Johnson", "+1234567892", User.Role.DOCTOR, User.Gender.FEMALE);
        createDoctor(doctorUser2, "MD002", "Neurology", 8, 
                "MD, PhD", 180.0, "Mon-Wed-Fri", "10:00 AM - 6:00 PM", "Neuro Care Center");
        
        User doctorUser3 = createUser("drmike", "mike@healthcare.com", "doctor123", 
                "Dr. Michael", "Brown", "+1234567893", User.Role.DOCTOR, User.Gender.MALE);
        createDoctor(doctorUser3, "MD003", "Orthopedics", 12, 
                "MD, FAAOS", 160.0, "Tue-Thu-Sat", "8:00 AM - 4:00 PM", "Orthopedic Institute");
        
        // Create Sample Patients
        User patientUser1 = createUser("patient", "patient@healthcare.com", "patient123", 
                "Alice", "Williams", "+1234567894", User.Role.PATIENT, User.Gender.FEMALE);
        createPatient(patientUser1, "Emergency Contact 1", "+1234567895", 
                "A+", "No significant medical history", "No known allergies", "None", "BlueCross", "BC123456");
        
        User patientUser2 = createUser("bobdoe", "bob@healthcare.com", "patient123", 
                "Bob", "Davis", "+1234567896", User.Role.PATIENT, User.Gender.MALE);
        createPatient(patientUser2, "Emergency Contact 2", "+1234567897", 
                "B+", "Diabetes Type 2", "Penicillin", "Metformin", "Aetna", "AE789012");
        
        // Create Diagnostic Centers
        DiagnosticCenter center1 = createDiagnosticCenter("Central Diagnostic Lab", 
                "123 Main St, City Center", "+1234567898", "central@diagnostics.com", 
                "Full-service diagnostic laboratory", "24/7");
        
        DiagnosticCenter center2 = createDiagnosticCenter("Advanced Imaging Center", 
                "456 Oak Ave, Medical District", "+1234567899", "imaging@diagnostics.com", 
                "Specialized in medical imaging", "Mon-Sat 8AM-8PM");
        
        // Create Diagnostic Tests
        createDiagnosticTest("Complete Blood Count (CBC)", "Full blood analysis", 
                new BigDecimal("25.00"), "Hematology", "Fasting not required", 15, center1);
        
        createDiagnosticTest("Lipid Profile", "Cholesterol and lipid analysis", 
                new BigDecimal("35.00"), "Biochemistry", "12-hour fasting required", 20, center1);
        
        createDiagnosticTest("Chest X-Ray", "Chest radiography", 
                new BigDecimal("50.00"), "Radiology", "No preparation required", 10, center2);
        
        createDiagnosticTest("MRI Brain", "Magnetic resonance imaging of brain", 
                new BigDecimal("400.00"), "Radiology", "Remove all metal objects", 45, center2);
        
        // Create Sample Appointments
        createAppointment(patientUser1, doctorUser1, LocalDateTime.now().plusDays(2), 
                "Regular Checkup", "Routine health checkup", Appointment.AppointmentStatus.SCHEDULED);
        
        createAppointment(patientUser2, doctorUser2, LocalDateTime.now().plusDays(5), 
                "Follow-up", "Diabetes follow-up", Appointment.AppointmentStatus.CONFIRMED);
        
        createAppointment(patientUser1, doctorUser3, LocalDateTime.now().minusDays(1), 
                "Consultation", "Knee pain consultation", Appointment.AppointmentStatus.COMPLETED);
        
        System.out.println("Sample data initialized successfully!");
    }
    
    private User createUser(String username, String email, String password, String firstName, 
                           String lastName, String phone, User.Role role, User.Gender gender) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setPhoneNumber(phone);
        user.setRole(role);
        user.setGender(gender);
        user.setIsActive(true);
        return userRepository.save(user);
    }
    
    private Doctor createDoctor(User user, String licenseNumber, String specialization, 
                               int experience, String qualification, double fee, 
                               String availableDays, String availableHours, String hospital) {
        Doctor doctor = new Doctor();
        doctor.setUser(user);
        doctor.setLicenseNumber(licenseNumber);
        doctor.setSpecialization(specialization);
        doctor.setYearsOfExperience(experience);
        doctor.setQualification(qualification);
        doctor.setConsultationFee(fee);
        doctor.setAvailableDays(availableDays);
        doctor.setAvailableHours(availableHours);
        doctor.setHospitalAffiliation(hospital);
        doctor.setIsAvailable(true);
        doctor.setBiography("Experienced " + specialization + " specialist with " + experience + " years of practice.");
        return doctorRepository.save(doctor);
    }
    
    private Patient createPatient(User user, String emergencyContact, String emergencyPhone, 
                                 String bloodGroup, String medicalHistory, String allergies, 
                                 String medications, String insurance, String policyNumber) {
        Patient patient = new Patient();
        patient.setUser(user);
        patient.setEmergencyContactName(emergencyContact);
        patient.setEmergencyContactPhone(emergencyPhone);
        patient.setBloodGroup(bloodGroup);
        patient.setMedicalHistory(medicalHistory);
        patient.setAllergies(allergies);
        patient.setCurrentMedications(medications);
        patient.setInsuranceProvider(insurance);
        patient.setInsurancePolicyNumber(policyNumber);
        return patientRepository.save(patient);
    }
    
    private DiagnosticCenter createDiagnosticCenter(String name, String address, String phone, 
                                                   String email, String description, String hours) {
        DiagnosticCenter center = new DiagnosticCenter();
        center.setName(name);
        center.setAddress(address);
        center.setPhoneNumber(phone);
        center.setEmail(email);
        center.setDescription(description);
        center.setOperatingHours(hours);
        center.setIsActive(true);
        return diagnosticCenterRepository.save(center);
    }
    
    private DiagnosticTest createDiagnosticTest(String name, String description, BigDecimal price, 
                                              String category, String instructions, int duration, 
                                              DiagnosticCenter center) {
        DiagnosticTest test = new DiagnosticTest();
        test.setName(name);
        test.setDescription(description);
        test.setPrice(price);
        test.setTestCategory(category);
        test.setPreparationInstructions(instructions);
        test.setDurationMinutes(duration);
        test.setDiagnosticCenter(center);
        test.setIsActive(true);
        return diagnosticTestRepository.save(test);
    }
    
    private Appointment createAppointment(User patient, User doctor, LocalDateTime dateTime, 
                                        String type, String symptoms, Appointment.AppointmentStatus status) {
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(dateTime);
        appointment.setAppointmentType(type);
        appointment.setSymptoms(symptoms);
        appointment.setStatus(status);
        appointment.setDurationMinutes(30);
        return appointmentRepository.save(appointment);
    }
}