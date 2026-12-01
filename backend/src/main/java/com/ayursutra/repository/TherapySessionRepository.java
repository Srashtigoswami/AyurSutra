package com.ayursutra.repository;

import com.ayursutra.entity.TherapySession;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Repository
public interface TherapySessionRepository extends JpaRepository<TherapySession, Long>, JpaSpecificationExecutor<TherapySession> {

    @EntityGraph(attributePaths = {"patient", "therapist", "room", "planTherapy"})
    List<TherapySession> findAll(Specification<TherapySession> spec, Sort sort);

    /**
     * Queries therapy sessions using dynamic Criteria predicates to avoid untyped NULL parameters in PostgreSQL.
     */
    default List<TherapySession> findSessions(LocalDate sessionDate, Long roomId, Long therapistId) {
        Specification<TherapySession> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (sessionDate != null) {
                predicates.add(cb.equal(root.get("sessionDate"), sessionDate));
            }
            if (roomId != null) {
                predicates.add(cb.equal(root.get("room").get("id"), roomId));
            }
            if (therapistId != null) {
                predicates.add(cb.equal(root.get("therapist").get("id"), therapistId));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        return findAll(spec, Sort.by(Sort.Order.asc("sessionDate"), Sort.Order.asc("startTime")));
    }

    @Query("SELECT s FROM TherapySession s WHERE s.room.id = :roomId AND s.sessionDate = :sessionDate " +
           "AND s.status NOT IN ('CANCELLED', 'MISSED') " +
           "AND (s.startTime < :endTime AND s.endTime > :startTime)")
    List<TherapySession> findRoomOverlapsAll(
            @Param("roomId") Long roomId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime);

    @Query("SELECT s FROM TherapySession s WHERE s.room.id = :roomId AND s.sessionDate = :sessionDate " +
           "AND s.status NOT IN ('CANCELLED', 'MISSED') " +
           "AND s.id != :excludeId " +
           "AND (s.startTime < :endTime AND s.endTime > :startTime)")
    List<TherapySession> findRoomOverlapsExcluding(
            @Param("roomId") Long roomId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludeId") Long excludeId);

    default List<TherapySession> findRoomOverlaps(
            Long roomId, LocalDate sessionDate, LocalTime startTime, LocalTime endTime, Long excludeId) {
        return excludeId == null
                ? findRoomOverlapsAll(roomId, sessionDate, startTime, endTime)
                : findRoomOverlapsExcluding(roomId, sessionDate, startTime, endTime, excludeId);
    }

    @Query("SELECT s FROM TherapySession s WHERE s.therapist.id = :therapistId AND s.sessionDate = :sessionDate " +
           "AND s.status NOT IN ('CANCELLED', 'MISSED') " +
           "AND (s.startTime < :endTime AND s.endTime > :startTime)")
    List<TherapySession> findTherapistOverlapsAll(
            @Param("therapistId") Long therapistId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime);

    @Query("SELECT s FROM TherapySession s WHERE s.therapist.id = :therapistId AND s.sessionDate = :sessionDate " +
           "AND s.status NOT IN ('CANCELLED', 'MISSED') " +
           "AND s.id != :excludeId " +
           "AND (s.startTime < :endTime AND s.endTime > :startTime)")
    List<TherapySession> findTherapistOverlapsExcluding(
            @Param("therapistId") Long therapistId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludeId") Long excludeId);

    default List<TherapySession> findTherapistOverlaps(
            Long therapistId, LocalDate sessionDate, LocalTime startTime, LocalTime endTime, Long excludeId) {
        return excludeId == null
                ? findTherapistOverlapsAll(therapistId, sessionDate, startTime, endTime)
                : findTherapistOverlapsExcluding(therapistId, sessionDate, startTime, endTime, excludeId);
    }

    @Query("SELECT COUNT(s) FROM TherapySession s WHERE s.therapist.id = :therapistId AND s.sessionDate = :sessionDate AND s.status NOT IN ('CANCELLED')")
    long countTherapistSessionsOnDate(
            @Param("therapistId") Long therapistId,
            @Param("sessionDate") LocalDate sessionDate);

    long countBySessionDateAndStatus(LocalDate sessionDate, TherapySession.SessionStatus status);

    long countBySessionDate(LocalDate sessionDate);
}
