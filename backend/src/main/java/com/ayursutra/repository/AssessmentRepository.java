package com.ayursutra.repository;

import com.ayursutra.entity.Assessment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {

    @Query("SELECT a FROM Assessment a JOIN FETCH a.patient JOIN FETCH a.physician WHERE a.patient.id = :patientId ORDER BY a.assessmentDate DESC, a.id DESC")
    List<Assessment> findByPatientIdWithDetails(@Param("patientId") Long patientId);

    @Query("SELECT a FROM Assessment a JOIN FETCH a.patient JOIN FETCH a.physician WHERE a.physician.id = :physicianId ORDER BY a.assessmentDate DESC")
    List<Assessment> findByPhysicianIdWithDetails(@Param("physicianId") Long physicianId);

    long countBySignedTrue();
}
