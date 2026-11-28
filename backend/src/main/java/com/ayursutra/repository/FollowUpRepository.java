package com.ayursutra.repository;

import com.ayursutra.entity.FollowUp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface FollowUpRepository extends JpaRepository<FollowUp, Long> {

    @Query("SELECT f FROM FollowUp f " +
           "JOIN FETCH f.patient " +
           "JOIN FETCH f.physician " +
           "WHERE (:status IS NULL OR f.status = :status) " +
           "AND (:date IS NULL OR f.scheduledDate = :date) " +
           "AND (:patientId IS NULL OR f.patient.id = :patientId) " +
           "ORDER BY f.scheduledDate ASC")
    List<FollowUp> findFollowUps(
            @Param("status") FollowUp.FollowUpStatus status,
            @Param("date") LocalDate date,
            @Param("patientId") Long patientId);

    long countByStatusAndScheduledDate(FollowUp.FollowUpStatus status, LocalDate scheduledDate);

    long countByScheduledDate(LocalDate scheduledDate);
}
