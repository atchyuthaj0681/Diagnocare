package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.repository.UserRepository;
import com.diagnocare.Healthcare.repository.DoctorRepository;
import com.diagnocare.Healthcare.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }
    
    public Optional<User> getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }
    
    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }
    
    public List<User> getUsersByRole(User.Role role) {
        return userRepository.findByRole(role);
    }
    
    public List<User> getActiveUsers() {
        return userRepository.findByIsActiveTrue();
    }
    
    public List<User> searchUsersByName(String name) {
        return userRepository.findByNameContaining(name);
    }
    
    public User updateUser(Long id, User updatedUser) {
        return userRepository.findById(id)
                .map(user -> {
                    user.setFirstName(updatedUser.getFirstName());
                    user.setLastName(updatedUser.getLastName());
                    user.setEmail(updatedUser.getEmail());
                    user.setPhoneNumber(updatedUser.getPhoneNumber());
                    user.setDateOfBirth(updatedUser.getDateOfBirth());
                    user.setGender(updatedUser.getGender());
                    user.setAddress(updatedUser.getAddress());
                    return userRepository.save(user);
                })
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }
    
    public User changePassword(Long id, String oldPassword, String newPassword) {
        return userRepository.findById(id)
                .map(user -> {
                    if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
                        throw new RuntimeException("Old password is incorrect");
                    }
                    user.setPassword(passwordEncoder.encode(newPassword));
                    return userRepository.save(user);
                })
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }
    
    public User deactivateUser(Long id) {
        return userRepository.findById(id)
                .map(user -> {
                    user.setIsActive(false);
                    return userRepository.save(user);
                })
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }
    
    public User activateUser(Long id) {
        return userRepository.findById(id)
                .map(user -> {
                    user.setIsActive(true);
                    return userRepository.save(user);
                })
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }
    
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
    
    public Long getUserCountByRole(User.Role role) {
        return userRepository.countByRole(role);
    }
    
    // Doctor specific methods
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }
    
    public List<Doctor> getAvailableDoctors() {
        return doctorRepository.findByIsAvailableTrue();
    }
    
    public List<Doctor> getDoctorsBySpecialization(String specialization) {
        return doctorRepository.findBySpecialization(specialization);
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
                    doctor.setIsAvailable(updatedDoctor.getIsAvailable());
                    return doctorRepository.save(doctor);
                })
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
    }
    
    // Patient specific methods
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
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
}