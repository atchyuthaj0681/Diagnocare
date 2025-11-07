package com.diagnocare.Healthcare.repository;

import com.diagnocare.Healthcare.entity.ContactSubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ContactSubmissionRepository extends JpaRepository<ContactSubmission, Long> {
    
    List<ContactSubmission> findByStatus(ContactSubmission.ContactStatus status);
    
    List<ContactSubmission> findByPriority(ContactSubmission.Priority priority);
    
    List<ContactSubmission> findByEmail(String email);
    
    List<ContactSubmission> findByAssignedTo(String assignedTo);
    
    @Query("SELECT cs FROM ContactSubmission cs WHERE cs.createdAt BETWEEN :startDate AND :endDate")
    List<ContactSubmission> findByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(cs) FROM ContactSubmission cs WHERE cs.status = :status")
    Long countByStatus(@Param("status") ContactSubmission.ContactStatus status);
    
    @Query("SELECT cs FROM ContactSubmission cs WHERE cs.fullName LIKE %:name% OR cs.email LIKE %:email%")
    List<ContactSubmission> findByNameOrEmail(@Param("name") String name, @Param("email") String email);
    
    @Query("SELECT cs FROM ContactSubmission cs ORDER BY cs.createdAt DESC")
    List<ContactSubmission> findAllOrderByCreatedAtDesc();
    
    @Query("SELECT cs FROM ContactSubmission cs WHERE cs.status = 'NEW' ORDER BY cs.priority DESC, cs.createdAt ASC")
    List<ContactSubmission> findNewSubmissionsOrderByPriority();
}