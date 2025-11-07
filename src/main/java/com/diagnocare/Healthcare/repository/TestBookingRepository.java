package com.diagnocare.Healthcare.repository;

import com.diagnocare.Healthcare.entity.TestBooking;
import com.diagnocare.Healthcare.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TestBookingRepository extends JpaRepository<TestBooking, Long> {
    
    List<TestBooking> findByPatient(User patient);
    
    List<TestBooking> findByPatientEmail(String patientEmail);
    
    List<TestBooking> findByStatus(TestBooking.BookingStatus status);
    
    List<TestBooking> findByTestCategory(String testCategory);
    
    List<TestBooking> findByAppointmentDate(LocalDate appointmentDate);
    
    List<TestBooking> findByAppointmentDateBetween(LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT tb FROM TestBooking tb WHERE tb.appointmentDate = :date AND tb.status IN (:statuses)")
    List<TestBooking> findByDateAndStatuses(@Param("date") LocalDate date, @Param("statuses") List<TestBooking.BookingStatus> statuses);
    
    @Query("SELECT COUNT(tb) FROM TestBooking tb WHERE tb.status = :status")
    Long countByStatus(@Param("status") TestBooking.BookingStatus status);
    
    @Query("SELECT COUNT(tb) FROM TestBooking tb WHERE tb.testCategory = :category")
    Long countByCategory(@Param("category") String category);
    
    @Query("SELECT tb FROM TestBooking tb WHERE tb.patientName LIKE %:name% OR tb.patientEmail LIKE %:email%")
    List<TestBooking> findByPatientNameOrEmail(@Param("name") String name, @Param("email") String email);
    
    List<TestBooking> findByCollectionType(TestBooking.CollectionType collectionType);
    
    @Query("SELECT tb FROM TestBooking tb WHERE tb.appointmentDate >= :today ORDER BY tb.appointmentDate ASC")
    List<TestBooking> findUpcomingBookings(@Param("today") LocalDate today);
}