package com.diagnocare.Healthcare.repository;

import com.diagnocare.Healthcare.entity.Patient;
import com.diagnocare.Healthcare.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
    
    Optional<Patient> findByUser(User user);
    
    List<Patient> findByBloodGroup(String bloodGroup);
    
    @Query("SELECT p FROM Patient p WHERE p.user.firstName LIKE %:name% OR p.user.lastName LIKE %:name%")
    List<Patient> findByNameContaining(@Param("name") String name);
    
    @Query("SELECT COUNT(p) FROM Patient p")
    Long countTotalPatients();
}