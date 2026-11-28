package com.ayursutra.repository;

import com.ayursutra.entity.TherapySession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface TherapySessionRepository extends JpaRepository<TherapySession, Long> {

    @Query("SELECT s FROM TherapySession s " +
           "JOIN FETCH s.patient " +
           "LEFT JOIN FETCH s.therapist " +
           "LEFT JOIN FETCH s.room " +
           "JOIN FETCH s.planTherapy " +
           "WHERE (:sessionDate IS NULL OR s.sessionDate = :sessionDate) " +
           "AND (:roomId IS NULL OR s.room.id = :roomId) " +
           "AND (:therapistId IS NULL OR s.therapist.id = :therapistId) " +
           "ORDER BY s.sessionDate ASC, s.startTime ASC")
    List<TherapySession> findSessions(
            @Param("sessionDate") LocalDate sessionDate,
            @Param("roomId") Long roomId,
            @Param("therapistId") Long therapistId);

    @Query("SELECT s FROM TherapySession s WHERE s.room.id = :roomId AND s.sessionDate = :sessionDate " +
           "AND s.status NOT IN ('CANCELLED', 'MISSED') " +
           "AND (:excludeId IS NULL OR s.id != :excludeId) " +
           "AND (s.startTime < :endTime AND s.endTime > :startTime)")
    List<TherapySession> findRoomOverlaps(
            @Param("roomId") Long roomId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludeId") Long excludeId);

    @Query("SELECT s FROM TherapySession s WHERE s.therapist.id = :therapistId AND s.sessionDate = :sessionDate " +
           "AND s.status NOT IN ('CANCELLED', 'MISSED') " +
           "AND (:excludeId IS NULL OR s.id != :excludeId) " +
           "AND (s.startTime < :endTime AND s.endTime > :startTime)")
    List<TherapySession> findTherapistOverlaps(
            @Param("therapistId") Long therapistId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludeId") Long excludeId);

    @Query("SELECT COUNT(s) FROM TherapySession s WHERE s.therapist.id = :therapistId AND s.sessionDate = :sessionDate AND s.status NOT IN ('CANCELLED')")
    long countTherapistSessionsOnDate(
            @Param("therapistId") Long therapistId,
            @Param("sessionDate") LocalDate sessionDate);

    long countBySessionDateAndStatus(LocalDate sessionDate, TherapySession.SessionStatus status);

    long countBySessionDate(LocalDate sessionDate);
}
