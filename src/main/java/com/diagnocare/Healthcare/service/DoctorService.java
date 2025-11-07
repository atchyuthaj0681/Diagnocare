package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.Appointment;
import com.diagnocare.Healthcare.entity.TestResult;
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
public class DoctorService {
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private TestResultRepository testResultRepository;
    
    // Doctor Profile Management
    public Optional<Doctor> getDoctorByUserId(Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            return doctorRepository.findByUser(user);
        }
        return Optional.empty();
    }
    
    public Doctor updateDoctorProfile(Long doctorId, Doctor updatedDoctor) {
        return doctorRepository.findById(doctorId)
                .map(doctor -> {
                    doctor.setLicenseNumber(updatedDoctor.getLicenseNumber());
                    doctor.setSpecialization(updatedDoctor.getSpecialization());
                    doctor.setYearsOfExperience(updatedDoctor.getYearsOfExperience());
                    doctor.setQualification(updatedDoctor.getQualification());
                    doctor.setConsultationFee(updatedDoctor.getConsultationFee());
                    doctor.setAvailableDays(updatedDoctor.getAvailableDays());
                    doctor.setAvailableHours(updatedDoctor.getAvailableHours());
                    doctor.setHospitalAffiliation(updatedDoctor.getHospitalAffiliation());
                    doctor.setBiography(updatedDoctor.getBiography());
                    return doctorRepository.save(doctor);
                })
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
    }
    
    // Appointment Management
    public List<Appointment> getDoctorAppointments(Long doctorId) {
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        return appointmentRepository.findByDoctor(doctor);
    }
    
    public List<Appointment> getDoctorAppointmentsByStatus(Long doctorId, Appointment.AppointmentStatus status) {
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        return appointmentRepository.findByDoctorAndStatus(doctor, status);
    }
    
    public List<Appointment> getDoctorTodayAppointments(Long doctorId) {
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay = LocalDateTime.now().withHour(23).withMinute(59).withSecond(59);
        
        return appointmentRepository.findByDoctorAndAppointmentDateBetween(doctor, startOfDay, endOfDay);
    }
    
    public Appointment approveAppointment(Long appointmentId) {
        return appointmentRepository.findById(appointmentId)
                .map(appointment -> {
                    appointment.setStatus(Appointment.AppointmentStatus.CONFIRMED);
                    return appointmentRepository.save(appointment);
                })
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));
    }
    
    public Appointment rejectAppointment(Long appointmentId, String reason) {
        return appointmentRepository.findById(appointmentId)
                .map(appointment -> {
                    appointment.setStatus(Appointment.AppointmentStatus.CANCELLED);
                    appointment.setNotes(reason);
                    return appointmentRepository.save(appointment);
                })
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));
    }
    
    public Appointment completeAppointment(Long appointmentId, String diagnosis, String prescription, String notes) {
        return appointmentRepository.findById(appointmentId)
                .map(appointment -> {
                    appointment.setStatus(Appointment.AppointmentStatus.COMPLETED);
                    appointment.setDiagnosis(diagnosis);
                    appointment.setPrescription(prescription);
                    appointment.setNotes(notes);
                    return appointmentRepository.save(appointment);
                })
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));
    }
    
    // Patient Management
    public List<Patient> getDoctorPatients(Long doctorId) {
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        // Get all patients who have had appointments with this doctor
        List<Appointment> appointments = appointmentRepository.findByDoctor(doctor);
        return appointments.stream()
                .map(appointment -> patientRepository.findByUser(appointment.getPatient()))
                .filter(Optional::isPresent)
                .map(Optional::get)
                .distinct()
                .toList();
    }
    
    public List<TestResult> getPatientTestResults(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return testResultRepository.findByPatientOrderByTestDateDesc(patient);
    }
    
    // Doctor Statistics
    public Map<String, Object> getDoctorStatistics(Long doctorId) {
        Map<String, Object> stats = new HashMap<>();
        
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        List<Appointment> allAppointments = appointmentRepository.findByDoctor(doctor);
        
        stats.put("totalAppointments", allAppointments.size());
        stats.put("scheduledAppointments", allAppointments.stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.SCHEDULED).count());
        stats.put("confirmedAppointments", allAppointments.stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.CONFIRMED).count());
        stats.put("completedAppointments", allAppointments.stream()
                .filter(a -> a.getStatus() == Appointment.AppointmentStatus.COMPLETED).count());
        
        // Today's appointments
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay = LocalDateTime.now().withHour(23).withMinute(59).withSecond(59);
        
        List<Appointment> todayAppointments = appointmentRepository.findByDoctorAndAppointmentDateBetween(
                doctor, startOfDay, endOfDay);
        stats.put("todayAppointments", todayAppointments.size());
        
        // This month's appointments
        LocalDateTime monthStart = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        List<Appointment> monthlyAppointments = appointmentRepository.findByDoctorAndAppointmentDateBetween(
                doctor, monthStart, LocalDateTime.now());
        stats.put("monthlyAppointments", monthlyAppointments.size());
        
        // Total patients
        stats.put("totalPatients", getDoctorPatients(doctorId).size());
        
        return stats;
    }
    
    // Schedule Management
    public List<Appointment> getDoctorUpcomingAppointments(Long doctorId) {
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        return appointmentRepository.findByDoctorAndAppointmentDateBetween(
                doctor, LocalDateTime.now(), LocalDateTime.now().plusDays(7));
    }
    
    public void updateAvailability(Long doctorId, boolean isAvailable) {
        doctorRepository.findById(doctorId)
                .ifPresentOrElse(
                        doctor -> {
                            doctor.setIsAvailable(isAvailable);
                            doctorRepository.save(doctor);
                        },
                        () -> {
                            throw new RuntimeException("Doctor not found with id: " + doctorId);
                        }
                );
    }
}