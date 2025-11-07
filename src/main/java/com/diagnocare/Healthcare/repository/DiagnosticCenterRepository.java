package com.diagnocare.Healthcare.repository;

import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DiagnosticCenterRepository extends JpaRepository<DiagnosticCenter, Long> {
    
    List<DiagnosticCenter> findByIsActiveTrue();
    
    @Query("SELECT dc FROM DiagnosticCenter dc WHERE dc.name LIKE %:name%")
    List<DiagnosticCenter> findByNameContaining(@Param("name") String name);
    
    @Query("SELECT dc FROM DiagnosticCenter dc WHERE dc.address LIKE %:location%")
    List<DiagnosticCenter> findByLocation(@Param("location") String location);
    
    @Query("SELECT COUNT(dc) FROM DiagnosticCenter dc WHERE dc.isActive = true")
    Long countActiveCenters();
}