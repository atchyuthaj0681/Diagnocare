package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.entity.DiagnosticCenter;
import com.diagnocare.Healthcare.entity.DiagnosticTest;
import com.diagnocare.Healthcare.entity.TestResult;
import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.repository.DiagnosticCenterRepository;
import com.diagnocare.Healthcare.repository.DiagnosticTestRepository;
import com.diagnocare.Healthcare.repository.TestResultRepository;
import com.diagnocare.Healthcare.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DiagnosticService {
    
    @Autowired
    private DiagnosticCenterRepository diagnosticCenterRepository;
    
    @Autowired
    private DiagnosticTestRepository diagnosticTestRepository;
    
    @Autowired
    private TestResultRepository testResultRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    // Diagnostic Center methods
    public List<DiagnosticCenter> getAllDiagnosticCenters() {
        return diagnosticCenterRepository.findAll();
    }
    
    public List<DiagnosticCenter> getActiveDiagnosticCenters() {
        return diagnosticCenterRepository.findByIsActiveTrue();
    }
    
    public Optional<DiagnosticCenter> getDiagnosticCenterById(Long id) {
        return diagnosticCenterRepository.findById(id);
    }
    
    public List<DiagnosticCenter> searchDiagnosticCentersByName(String name) {
        return diagnosticCenterRepository.findByNameContaining(name);
    }
    
    public List<DiagnosticCenter> getDiagnosticCentersByLocation(String location) {
        return diagnosticCenterRepository.findByLocation(location);
    }
    
    public DiagnosticCenter createDiagnosticCenter(DiagnosticCenter center) {
        return diagnosticCenterRepository.save(center);
    }
    
    public DiagnosticCenter updateDiagnosticCenter(Long id, DiagnosticCenter updatedCenter) {
        return diagnosticCenterRepository.findById(id)
                .map(center -> {
                    center.setName(updatedCenter.getName());
                    center.setAddress(updatedCenter.getAddress());
                    center.setPhoneNumber(updatedCenter.getPhoneNumber());
                    center.setEmail(updatedCenter.getEmail());
                    center.setDescription(updatedCenter.getDescription());
                    center.setOperatingHours(updatedCenter.getOperatingHours());
                    center.setIsActive(updatedCenter.getIsActive());
                    return diagnosticCenterRepository.save(center);
                })
                .orElseThrow(() -> new RuntimeException("Diagnostic Center not found with id: " + id));
    }
    
    public void deleteDiagnosticCenter(Long id) {
        diagnosticCenterRepository.deleteById(id);
    }
    
    // Diagnostic Test methods
    public List<DiagnosticTest> getAllDiagnosticTests() {
        return diagnosticTestRepository.findAll();
    }
    
    public List<DiagnosticTest> getActiveDiagnosticTests() {
        return diagnosticTestRepository.findByIsActiveTrue();
    }
    
    public Optional<DiagnosticTest> getDiagnosticTestById(Long id) {
        return diagnosticTestRepository.findById(id);
    }
    
    public List<DiagnosticTest> getDiagnosticTestsByCenter(Long centerId) {
        DiagnosticCenter center = diagnosticCenterRepository.findById(centerId)
                .orElseThrow(() -> new RuntimeException("Diagnostic Center not found"));
        return diagnosticTestRepository.findByDiagnosticCenter(center);
    }
    
    public List<DiagnosticTest> getActiveDiagnosticTestsByCenter(Long centerId) {
        DiagnosticCenter center = diagnosticCenterRepository.findById(centerId)
                .orElseThrow(() -> new RuntimeException("Diagnostic Center not found"));
        return diagnosticTestRepository.findActiveByCenterId(center);
    }
    
    public List<DiagnosticTest> searchDiagnosticTestsByName(String name) {
        return diagnosticTestRepository.findByNameContaining(name);
    }
    
    public List<DiagnosticTest> getDiagnosticTestsByCategory(String category) {
        return diagnosticTestRepository.findByTestCategory(category);
    }
    
    public List<DiagnosticTest> getDiagnosticTestsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        return diagnosticTestRepository.findByPriceRange(minPrice, maxPrice);
    }
    
    public DiagnosticTest createDiagnosticTest(DiagnosticTest test) {
        return diagnosticTestRepository.save(test);
    }
    
    public DiagnosticTest updateDiagnosticTest(Long id, DiagnosticTest updatedTest) {
        return diagnosticTestRepository.findById(id)
                .map(test -> {
                    test.setName(updatedTest.getName());
                    test.setDescription(updatedTest.getDescription());
                    test.setPrice(updatedTest.getPrice());
                    test.setTestCategory(updatedTest.getTestCategory());
                    test.setPreparationInstructions(updatedTest.getPreparationInstructions());
                    test.setDurationMinutes(updatedTest.getDurationMinutes());
                    test.setIsActive(updatedTest.getIsActive());
                    return diagnosticTestRepository.save(test);
                })
                .orElseThrow(() -> new RuntimeException("Diagnostic Test not found with id: " + id));
    }
    
    public void deleteDiagnosticTest(Long id) {
        diagnosticTestRepository.deleteById(id);
    }
    
    // Test Result methods
    public List<TestResult> getAllTestResults() {
        return testResultRepository.findAll();
    }
    
    public Optional<TestResult> getTestResultById(Long id) {
        return testResultRepository.findById(id);
    }
    
    public List<TestResult> getTestResultsByPatient(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return testResultRepository.findByPatient(patient);
    }
    
    public List<TestResult> getTestResultsByPatientOrderByDate(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return testResultRepository.findByPatientOrderByTestDateDesc(patient);
    }
    
    public List<TestResult> getTestResultsByDiagnosticCenter(Long centerId) {
        DiagnosticCenter center = diagnosticCenterRepository.findById(centerId)
                .orElseThrow(() -> new RuntimeException("Diagnostic Center not found"));
        return testResultRepository.findByDiagnosticCenter(center);
    }
    
    public List<TestResult> getTestResultsByStatus(TestResult.TestStatus status) {
        return testResultRepository.findByStatus(status);
    }
    
    public List<TestResult> getTestResultsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return testResultRepository.findByTestDateBetween(startDate, endDate);
    }
    
    public TestResult createTestResult(TestResult testResult) {
        testResult.setStatus(TestResult.TestStatus.PENDING);
        return testResultRepository.save(testResult);
    }
    
    public TestResult updateTestResult(Long id, TestResult updatedResult) {
        return testResultRepository.findById(id)
                .map(result -> {
                    result.setTestDate(updatedResult.getTestDate());
                    result.setResultData(updatedResult.getResultData());
                    result.setNormalRange(updatedResult.getNormalRange());
                    result.setStatus(updatedResult.getStatus());
                    result.setTechnicianNotes(updatedResult.getTechnicianNotes());
                    result.setDoctorNotes(updatedResult.getDoctorNotes());
                    result.setReportFilePath(updatedResult.getReportFilePath());
                    return testResultRepository.save(result);
                })
                .orElseThrow(() -> new RuntimeException("Test Result not found with id: " + id));
    }
    
    public TestResult updateTestResultStatus(Long id, TestResult.TestStatus status) {
        return testResultRepository.findById(id)
                .map(result -> {
                    result.setStatus(status);
                    return testResultRepository.save(result);
                })
                .orElseThrow(() -> new RuntimeException("Test Result not found with id: " + id));
    }
    
    public void deleteTestResult(Long id) {
        testResultRepository.deleteById(id);
    }
    
    public Long getTestResultCountByStatus(TestResult.TestStatus status) {
        return testResultRepository.countByStatus(status);
    }
    
    public Long getActiveCentersCount() {
        return diagnosticCenterRepository.countActiveCenters();
    }
    
    public Long getActiveTestsCount() {
        return diagnosticTestRepository.countActiveTests();
    }
}