package com.diagnocare.Healthcare.controller;

import com.diagnocare.Healthcare.entity.TestBooking;
import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.service.TestBookingService;
import com.diagnocare.Healthcare.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/test-bookings")
public class TestBookingController {
    
    @Autowired
    private TestBookingService testBookingService;
    
    @Autowired
    private AuthService authService;
    
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public ResponseEntity<List<TestBooking>> getAllTestBookings() {
        List<TestBooking> bookings = testBookingService.getAllTestBookings();
        return ResponseEntity.ok(bookings);
    }
    
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR') or hasRole('PATIENT')")
    public ResponseEntity<?> getTestBookingById(@PathVariable Long id) {
        try {
            TestBooking booking = testBookingService.getTestBookingById(id)
                    .orElseThrow(() -> new RuntimeException("Test booking not found"));
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/my-bookings")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<?> getMyBookings(Authentication authentication) {
        try {
            User currentUser = authService.getCurrentUserFromAuth(authentication);
            List<TestBooking> bookings = testBookingService.getTestBookingsByEmail(currentUser.getEmail());
            return ResponseEntity.ok(bookings);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public ResponseEntity<List<TestBooking>> getTestBookingsByStatus(@PathVariable TestBooking.BookingStatus status) {
        List<TestBooking> bookings = testBookingService.getTestBookingsByStatus(status);
        return ResponseEntity.ok(bookings);
    }
    
    @GetMapping("/category/{category}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public ResponseEntity<List<TestBooking>> getTestBookingsByCategory(@PathVariable String category) {
        List<TestBooking> bookings = testBookingService.getTestBookingsByCategory(category);
        return ResponseEntity.ok(bookings);
    }
    
    @GetMapping("/today")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public ResponseEntity<List<TestBooking>> getTodayBookings() {
        List<TestBooking> bookings = testBookingService.getTodayBookings();
        return ResponseEntity.ok(bookings);
    }
    
    @GetMapping("/upcoming")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR') or hasRole('PATIENT')")
    public ResponseEntity<List<TestBooking>> getUpcomingBookings() {
        List<TestBooking> bookings = testBookingService.getUpcomingBookings();
        return ResponseEntity.ok(bookings);
    }
    
    @PostMapping
    public ResponseEntity<?> createTestBooking(@Valid @RequestBody TestBooking testBooking) {
        try {
            TestBooking createdBooking = testBookingService.createTestBooking(testBooking);
            return ResponseEntity.ok(createdBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('PATIENT')")
    public ResponseEntity<?> updateTestBooking(@PathVariable Long id, @Valid @RequestBody TestBooking updatedBooking) {
        try {
            TestBooking booking = testBookingService.updateTestBooking(id, updatedBooking);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}/cancel")
    @PreAuthorize("hasRole('ADMIN') or hasRole('PATIENT')")
    public ResponseEntity<?> cancelTestBooking(@PathVariable Long id, @RequestParam(required = false) String reason) {
        try {
            TestBooking booking = testBookingService.updateBookingStatus(id, TestBooking.BookingStatus.CANCELLED);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public ResponseEntity<?> updateBookingStatus(@PathVariable Long id, @RequestParam TestBooking.BookingStatus status) {
        try {
            TestBooking booking = testBookingService.updateBookingStatus(id, status);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}/payment-status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updatePaymentStatus(@PathVariable Long id, @RequestParam TestBooking.PaymentStatus paymentStatus) {
        try {
            TestBooking booking = testBookingService.updatePaymentStatus(id, paymentStatus);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteTestBooking(@PathVariable Long id) {
        try {
            testBookingService.deleteTestBooking(id);
            return ResponseEntity.ok("Test booking deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/count/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Long> getBookingCountByStatus(@PathVariable TestBooking.BookingStatus status) {
        Long count = testBookingService.getBookingCountByStatus(status);
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/count/category/{category}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Long> getBookingCountByCategory(@PathVariable String category) {
        Long count = testBookingService.getBookingCountByCategory(category);
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/search")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public ResponseEntity<List<TestBooking>> searchBookings(@RequestParam String searchTerm) {
        List<TestBooking> bookings = testBookingService.searchBookings(searchTerm);
        return ResponseEntity.ok(bookings);
    }
}