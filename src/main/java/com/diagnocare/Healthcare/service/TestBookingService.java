package com.diagnocare.Healthcare.service;

import com.diagnocare.Healthcare.entity.TestBooking;
import com.diagnocare.Healthcare.entity.User;
import com.diagnocare.Healthcare.repository.TestBookingRepository;
import com.diagnocare.Healthcare.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class TestBookingService {
    
    @Autowired
    private TestBookingRepository testBookingRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<TestBooking> getAllTestBookings() {
        return testBookingRepository.findAll();
    }
    
    public Optional<TestBooking> getTestBookingById(Long id) {
        return testBookingRepository.findById(id);
    }
    
    public List<TestBooking> getTestBookingsByPatient(User patient) {
        return testBookingRepository.findByPatient(patient);
    }
    
    public List<TestBooking> getTestBookingsByEmail(String email) {
        return testBookingRepository.findByPatientEmail(email);
    }
    
    public List<TestBooking> getTestBookingsByStatus(TestBooking.BookingStatus status) {
        return testBookingRepository.findByStatus(status);
    }
    
    public List<TestBooking> getTestBookingsByCategory(String category) {
        return testBookingRepository.findByTestCategory(category);
    }
    
    public List<TestBooking> getTestBookingsByDate(LocalDate date) {
        return testBookingRepository.findByAppointmentDate(date);
    }
    
    public List<TestBooking> getTodayBookings() {
        return testBookingRepository.findByAppointmentDate(LocalDate.now());
    }
    
    public List<TestBooking> getUpcomingBookings() {
        return testBookingRepository.findUpcomingBookings(LocalDate.now());
    }
    
    public List<TestBooking> getBookingsForDateRange(LocalDate startDate, LocalDate endDate) {
        return testBookingRepository.findByAppointmentDateBetween(startDate, endDate);
    }
    
    public TestBooking createTestBooking(TestBooking testBooking) {
        // Generate booking reference
        testBooking.setBookingReference("TB" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        
        // Try to link with existing user if email matches
        Optional<User> existingUser = userRepository.findByEmail(testBooking.getPatientEmail());
        if (existingUser.isPresent()) {
            testBooking.setPatient(existingUser.get());
        }
        
        return testBookingRepository.save(testBooking);
    }
    
    public TestBooking updateTestBooking(Long id, TestBooking updatedBooking) {
        return testBookingRepository.findById(id)
                .map(booking -> {
                    booking.setPatientName(updatedBooking.getPatientName());
                    booking.setPatientEmail(updatedBooking.getPatientEmail());
                    booking.setPatientPhone(updatedBooking.getPatientPhone());
                    booking.setPatientAge(updatedBooking.getPatientAge());
                    booking.setPatientGender(updatedBooking.getPatientGender());
                    booking.setTestName(updatedBooking.getTestName());
                    booking.setTestCategory(updatedBooking.getTestCategory());
                    booking.setTestPrice(updatedBooking.getTestPrice());
                    booking.setAppointmentDate(updatedBooking.getAppointmentDate());
                    booking.setAppointmentTime(updatedBooking.getAppointmentTime());
                    booking.setLabName(updatedBooking.getLabName());
                    booking.setLabAddress(updatedBooking.getLabAddress());
                    booking.setCollectionType(updatedBooking.getCollectionType());
                    booking.setHomeAddress(updatedBooking.getHomeAddress());
                    booking.setSpecialInstructions(updatedBooking.getSpecialInstructions());
                    booking.setFastingRequired(updatedBooking.getFastingRequired());
                    booking.setReportDeliveryMethod(updatedBooking.getReportDeliveryMethod());
                    booking.setTotalAmount(updatedBooking.getTotalAmount());
                    return testBookingRepository.save(booking);
                })
                .orElseThrow(() -> new RuntimeException("Test booking not found with id: " + id));
    }
    
    public TestBooking updateBookingStatus(Long id, TestBooking.BookingStatus status) {
        return testBookingRepository.findById(id)
                .map(booking -> {
                    booking.setStatus(status);
                    return testBookingRepository.save(booking);
                })
                .orElseThrow(() -> new RuntimeException("Test booking not found with id: " + id));
    }
    
    public TestBooking updatePaymentStatus(Long id, TestBooking.PaymentStatus paymentStatus) {
        return testBookingRepository.findById(id)
                .map(booking -> {
                    booking.setPaymentStatus(paymentStatus);
                    return testBookingRepository.save(booking);
                })
                .orElseThrow(() -> new RuntimeException("Test booking not found with id: " + id));
    }
    
    public void deleteTestBooking(Long id) {
        testBookingRepository.deleteById(id);
    }
    
    public Long getBookingCountByStatus(TestBooking.BookingStatus status) {
        return testBookingRepository.countByStatus(status);
    }
    
    public Long getBookingCountByCategory(String category) {
        return testBookingRepository.countByCategory(category);
    }
    
    public List<TestBooking> searchBookings(String searchTerm) {
        return testBookingRepository.findByPatientNameOrEmail(searchTerm, searchTerm);
    }
}