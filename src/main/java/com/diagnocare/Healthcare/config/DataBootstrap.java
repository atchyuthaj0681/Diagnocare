package com.diagnocare.Healthcare.config;

import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataBootstrap implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create default doctor if not exists
        if (userRepository.count() == 0) {
            // Create default doctor
            User doctor = new User();
            doctor.setUsername("doctor");
            doctor.setEmail("doctor@healthcare.com");
            doctor.setPassword(passwordEncoder.encode("doctor123"));
            doctor.setFirstName("Dr. John");
            doctor.setLastName("Smith");
            doctor.setPhoneNumber("+1-555-0123");
            doctor.setDateOfBirth("1980-01-01");
            doctor.setGender(User.Gender.MALE);
            doctor.setAddress("123 Medical Center Dr");
            doctor.setRole(User.Role.DOCTOR);
            
            userRepository.save(doctor);
            
            System.out.println("Default doctor created - Username: doctor, Password: doctor123");
        }
    }
}