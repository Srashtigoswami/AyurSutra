package com.ayursutra.repository;

import com.ayursutra.entity.TreatmentPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TreatmentPlanRepository extends JpaRepository<TreatmentPlan, Long> {

    @Query("SELECT tp FROM TreatmentPlan tp LEFT JOIN FETCH tp.therapies WHERE tp.id = :id")
    Optional<TreatmentPlan> findByIdWithTherapies(@Param("id") Long id);

    @Query("SELECT tp FROM TreatmentPlan tp WHERE tp.patient.id = :patientId ORDER BY tp.createdAt DESC")
    List<TreatmentPlan> findByPatientId(@Param("patientId") Long patientId);

    @Query("SELECT tp FROM TreatmentPlan tp WHERE tp.status = :status ORDER BY tp.createdAt DESC")
    List<TreatmentPlan> findByStatus(@Param("status") TreatmentPlan.PlanStatus status);

    @Query("SELECT COALESCE(MAX(tp.id), 0) FROM TreatmentPlan tp")
    Long findMaxId();

    long countByStatus(TreatmentPlan.PlanStatus status);
}
