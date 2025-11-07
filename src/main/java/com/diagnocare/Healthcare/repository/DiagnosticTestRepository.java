package com.diagnocare.Healthcare.repository;

import com.diagnocare.Healthcare.entity.DiagnosticTest;
import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface DiagnosticTestRepository extends JpaRepository<DiagnosticTest, Long> {
    
    List<DiagnosticTest> findByDiagnosticCenter(DiagnosticCenter diagnosticCenter);
    
    List<DiagnosticTest> findByIsActiveTrue();
    
    @Query("SELECT dt FROM DiagnosticTest dt WHERE dt.diagnosticCenter = :center AND dt.isActive = true")
    List<DiagnosticTest> findActiveByCenterId(@Param("center") DiagnosticCenter center);
    
    @Query("SELECT dt FROM DiagnosticTest dt WHERE dt.name LIKE %:name%")
    List<DiagnosticTest> findByNameContaining(@Param("name") String name);
    
    List<DiagnosticTest> findByTestCategory(String testCategory);
    
    @Query("SELECT dt FROM DiagnosticTest dt WHERE dt.price BETWEEN :minPrice AND :maxPrice")
    List<DiagnosticTest> findByPriceRange(@Param("minPrice") BigDecimal minPrice, 
                                         @Param("maxPrice") BigDecimal maxPrice);
    
    @Query("SELECT COUNT(dt) FROM DiagnosticTest dt WHERE dt.isActive = true")
    Long countActiveTests();
}