package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.dto.JwtResponseDto;
import com.diagnocare.Healthcare.dto.LoginDto;
import com.diagnocare.Healthcare.dto.UserRegistrationDto;
import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.repository.UserRepository;
import com.diagnocare.Healthcare.repository.PatientRepository;
import com.diagnocare.Healthcare.repository.DoctorRepository;
import com.diagnocare.Healthcare.config.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private AuthenticationManager authenticationManager;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtils jwtUtils;
    
    public JwtResponseDto authenticateUser(LoginDto loginDto) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginDto.getUsernameOrEmail(), loginDto.getPassword()));
        
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);
        
        UserDetailsServiceImpl.UserPrincipal userDetails = (UserDetailsServiceImpl.UserPrincipal) authentication.getPrincipal();
        
        return new JwtResponseDto(jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getEmail(),
                userDetails.getAuthorities().iterator().next().getAuthority());
    }
    
    @Transactional
    public String registerUser(UserRegistrationDto registrationDto) {
        if (userRepository.existsByUsername(registrationDto.getUsername())) {
            throw new RuntimeException("Error: Username is already taken!");
        }
        
        if (userRepository.existsByEmail(registrationDto.getEmail())) {
            throw new RuntimeException("Error: Email is already in use!");
        }
        
        // Create new user
        User user = new User();
        user.setUsername(registrationDto.getUsername());
        user.setEmail(registrationDto.getEmail());
        user.setPassword(passwordEncoder.encode(registrationDto.getPassword()));
        user.setFirstName(registrationDto.getFirstName());
        user.setLastName(registrationDto.getLastName());
        user.setPhoneNumber(registrationDto.getPhoneNumber());
        user.setDateOfBirth(registrationDto.getDateOfBirth());
        user.setGender(registrationDto.getGender());
        user.setAddress(registrationDto.getAddress());
        user.setRole(registrationDto.getRole());
        user.setIsActive(true);
        
        User savedUser = userRepository.save(user);
        
        // Create role-specific records
        if (registrationDto.getRole() == User.Role.PATIENT) {
            Patient patient = new Patient();
            patient.setUser(savedUser);
            patientRepository.save(patient);
        } else if (registrationDto.getRole() == User.Role.DOCTOR) {
            Doctor doctor = new Doctor();
            doctor.setUser(savedUser);
            doctor.setIsAvailable(false); // Will be set to true after profile completion
            
            // Set license number if provided
            if (registrationDto.getLicenseNumber() != null && !registrationDto.getLicenseNumber().trim().isEmpty()) {
                doctor.setLicenseNumber(registrationDto.getLicenseNumber().trim());
            } else {
                throw new RuntimeException("License number is required for doctor registration");
            }
            
            // Set specialization if provided
            if (registrationDto.getSpecialization() != null && !registrationDto.getSpecialization().trim().isEmpty()) {
                doctor.setSpecialization(registrationDto.getSpecialization().trim());
            } else {
                throw new RuntimeException("Specialization is required for doctor registration");
            }
            
            doctorRepository.save(doctor);
        }
        
        return "User registered successfully!";
    }
    
    public Boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }
    
    public Boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }
    
    public User getCurrentUserFromAuth(Authentication authentication) {
        UserDetailsServiceImpl.UserPrincipal userPrincipal = (UserDetailsServiceImpl.UserPrincipal) authentication.getPrincipal();
        return userRepository.findByUsername(userPrincipal.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}