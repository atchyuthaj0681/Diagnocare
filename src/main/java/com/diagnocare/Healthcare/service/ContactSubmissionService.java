package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.entity.ContactSubmission;
import com.diagnocare.Healthcare.repository.ContactSubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ContactSubmissionService {
    
    @Autowired
    private ContactSubmissionRepository contactSubmissionRepository;
    
    public List<ContactSubmission> getAllContactSubmissions() {
        return contactSubmissionRepository.findAllOrderByCreatedAtDesc();
    }
    
    public Optional<ContactSubmission> getContactSubmissionById(Long id) {
        return contactSubmissionRepository.findById(id);
    }
    
    public List<ContactSubmission> getContactSubmissionsByStatus(ContactSubmission.ContactStatus status) {
        return contactSubmissionRepository.findByStatus(status);
    }
    
    public List<ContactSubmission> getContactSubmissionsByPriority(ContactSubmission.Priority priority) {
        return contactSubmissionRepository.findByPriority(priority);
    }
    
    public List<ContactSubmission> getContactSubmissionsByEmail(String email) {
        return contactSubmissionRepository.findByEmail(email);
    }
    
    public List<ContactSubmission> getNewSubmissions() {
        return contactSubmissionRepository.findNewSubmissionsOrderByPriority();
    }
    
    public List<ContactSubmission> getContactSubmissionsForDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return contactSubmissionRepository.findByDateRange(startDate, endDate);
    }
    
    public ContactSubmission createContactSubmission(ContactSubmission contactSubmission) {
        return contactSubmissionRepository.save(contactSubmission);
    }
    
    public ContactSubmission updateContactSubmission(Long id, ContactSubmission updatedSubmission) {
        return contactSubmissionRepository.findById(id)
                .map(submission -> {
                    submission.setFullName(updatedSubmission.getFullName());
                    submission.setEmail(updatedSubmission.getEmail());
                    submission.setPhone(updatedSubmission.getPhone());
                    submission.setSubject(updatedSubmission.getSubject());
                    submission.setMessage(updatedSubmission.getMessage());
                    submission.setPriority(updatedSubmission.getPriority());
                    return contactSubmissionRepository.save(submission);
                })
                .orElseThrow(() -> new RuntimeException("Contact submission not found with id: " + id));
    }
    
    public ContactSubmission updateContactStatus(Long id, ContactSubmission.ContactStatus status) {
        return contactSubmissionRepository.findById(id)
                .map(submission -> {
                    submission.setStatus(status);
                    if (status == ContactSubmission.ContactStatus.RESPONDED) {
                        submission.setRespondedAt(LocalDateTime.now());
                    }
                    return contactSubmissionRepository.save(submission);
                })
                .orElseThrow(() -> new RuntimeException("Contact submission not found with id: " + id));
    }
    
    public ContactSubmission addResponse(Long id, String response, String assignedTo) {
        return contactSubmissionRepository.findById(id)
                .map(submission -> {
                    submission.setResponse(response);
                    submission.setAssignedTo(assignedTo);
                    submission.setStatus(ContactSubmission.ContactStatus.RESPONDED);
                    submission.setRespondedAt(LocalDateTime.now());
                    return contactSubmissionRepository.save(submission);
                })
                .orElseThrow(() -> new RuntimeException("Contact submission not found with id: " + id));
    }
    
    public ContactSubmission assignToStaff(Long id, String assignedTo) {
        return contactSubmissionRepository.findById(id)
                .map(submission -> {
                    submission.setAssignedTo(assignedTo);
                    submission.setStatus(ContactSubmission.ContactStatus.IN_PROGRESS);
                    return contactSubmissionRepository.save(submission);
                })
                .orElseThrow(() -> new RuntimeException("Contact submission not found with id: " + id));
    }
    
    public void deleteContactSubmission(Long id) {
        contactSubmissionRepository.deleteById(id);
    }
    
    public Long getSubmissionCountByStatus(ContactSubmission.ContactStatus status) {
        return contactSubmissionRepository.countByStatus(status);
    }
    
    public List<ContactSubmission> searchSubmissions(String searchTerm) {
        return contactSubmissionRepository.findByNameOrEmail(searchTerm, searchTerm);
    }
}