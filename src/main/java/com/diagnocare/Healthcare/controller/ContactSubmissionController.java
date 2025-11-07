package com.diagnocare.Healthcare.controller;

import com.diagnocare.Healthcare.entity.ContactSubmission;
import com.diagnocare.Healthcare.service.ContactSubmissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/contact")
public class ContactSubmissionController {
    
    @Autowired
    private ContactSubmissionService contactSubmissionService;
    
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ContactSubmission>> getAllContactSubmissions() {
        List<ContactSubmission> submissions = contactSubmissionService.getAllContactSubmissions();
        return ResponseEntity.ok(submissions);
    }
    
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getContactSubmissionById(@PathVariable Long id) {
        try {
            ContactSubmission submission = contactSubmissionService.getContactSubmissionById(id)
                    .orElseThrow(() -> new RuntimeException("Contact submission not found"));
            return ResponseEntity.ok(submission);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ContactSubmission>> getContactSubmissionsByStatus(@PathVariable ContactSubmission.ContactStatus status) {
        List<ContactSubmission> submissions = contactSubmissionService.getContactSubmissionsByStatus(status);
        return ResponseEntity.ok(submissions);
    }
    
    @GetMapping("/priority/{priority}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ContactSubmission>> getContactSubmissionsByPriority(@PathVariable ContactSubmission.Priority priority) {
        List<ContactSubmission> submissions = contactSubmissionService.getContactSubmissionsByPriority(priority);
        return ResponseEntity.ok(submissions);
    }
    
    @GetMapping("/new")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ContactSubmission>> getNewSubmissions() {
        List<ContactSubmission> submissions = contactSubmissionService.getNewSubmissions();
        return ResponseEntity.ok(submissions);
    }
    
    @PostMapping
    public ResponseEntity<?> createContactSubmission(@Valid @RequestBody ContactSubmission contactSubmission) {
        try {
            ContactSubmission createdSubmission = contactSubmissionService.createContactSubmission(contactSubmission);
            return ResponseEntity.ok(createdSubmission);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateContactSubmission(@PathVariable Long id, @Valid @RequestBody ContactSubmission updatedSubmission) {
        try {
            ContactSubmission submission = contactSubmissionService.updateContactSubmission(id, updatedSubmission);
            return ResponseEntity.ok(submission);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateContactStatus(@PathVariable Long id, @RequestParam ContactSubmission.ContactStatus status) {
        try {
            ContactSubmission submission = contactSubmissionService.updateContactStatus(id, status);
            return ResponseEntity.ok(submission);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}/response")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> addResponse(@PathVariable Long id, @RequestParam String response, @RequestParam String assignedTo) {
        try {
            ContactSubmission submission = contactSubmissionService.addResponse(id, response, assignedTo);
            return ResponseEntity.ok(submission);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> assignToStaff(@PathVariable Long id, @RequestParam String assignedTo) {
        try {
            ContactSubmission submission = contactSubmissionService.assignToStaff(id, assignedTo);
            return ResponseEntity.ok(submission);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteContactSubmission(@PathVariable Long id) {
        try {
            contactSubmissionService.deleteContactSubmission(id);
            return ResponseEntity.ok("Contact submission deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/count/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Long> getSubmissionCountByStatus(@PathVariable ContactSubmission.ContactStatus status) {
        Long count = contactSubmissionService.getSubmissionCountByStatus(status);
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/search")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ContactSubmission>> searchSubmissions(@RequestParam String searchTerm) {
        List<ContactSubmission> submissions = contactSubmissionService.searchSubmissions(searchTerm);
        return ResponseEntity.ok(submissions);
    }
    
    @GetMapping("/my-submissions")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<?> getMySubmissions(@RequestParam String email) {
        try {
            List<ContactSubmission> submissions = contactSubmissionService.getContactSubmissionsByEmail(email);
            return ResponseEntity.ok(submissions);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}