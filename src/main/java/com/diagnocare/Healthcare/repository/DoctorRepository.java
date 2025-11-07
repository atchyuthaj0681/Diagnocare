package com.diagnocare.Healthcare.repository;

import com.diagnocare.Healthcare.entity.Doctor;
import com.diagnocare.Healthcare.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    
    Optional<Doctor> findByUser(User user);
    
    Optional<Doctor> findByLicenseNumber(String licenseNumber);
    
    List<Doctor> findBySpecialization(String specialization);
    
    List<Doctor> findByIsAvailableTrue();
    
    @Query("SELECT d FROM Doctor d WHERE d.specialization = :specialization AND d.isAvailable = true")
    List<Doctor> findAvailableBySpecialization(@Param("specialization") String specialization);
    
    @Query("SELECT d FROM Doctor d WHERE d.user.firstName LIKE %:name% OR d.user.lastName LIKE %:name%")
    List<Doctor> findByNameContaining(@Param("name") String name);
    
    @Query("SELECT COUNT(d) FROM Doctor d WHERE d.isAvailable = true")
    Long countAvailableDoctors();
}