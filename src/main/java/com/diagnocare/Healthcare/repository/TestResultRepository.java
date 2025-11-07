package com.diagnocare.Healthcare.repository;

import com.diagnocare.Healthcare.entity.TestResult;
import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.entity.DiagnosticTest;
import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TestResultRepository extends JpaRepository<TestResult, Long> {
    
    List<TestResult> findByPatient(User patient);
    
    List<TestResult> findByDiagnosticTest(DiagnosticTest diagnosticTest);
    
    List<TestResult> findByDiagnosticCenter(DiagnosticCenter diagnosticCenter);
    
    List<TestResult> findByStatus(TestResult.TestStatus status);
    
    @Query("SELECT tr FROM TestResult tr WHERE tr.patient = :patient AND tr.status = :status")
    List<TestResult> findByPatientAndStatus(@Param("patient") User patient, 
                                          @Param("status") TestResult.TestStatus status);
    
    @Query("SELECT tr FROM TestResult tr WHERE tr.testDate BETWEEN :startDate AND :endDate")
    List<TestResult> findByTestDateBetween(@Param("startDate") LocalDateTime startDate, 
                                         @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT tr FROM TestResult tr WHERE tr.patient = :patient ORDER BY tr.testDate DESC")
    List<TestResult> findByPatientOrderByTestDateDesc(@Param("patient") User patient);
    
    @Query("SELECT COUNT(tr) FROM TestResult tr WHERE tr.status = :status")
    Long countByStatus(@Param("status") TestResult.TestStatus status);
}