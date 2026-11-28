package com.ayursutra.repository;

import com.ayursutra.entity.PlanTherapy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlanTherapyRepository extends JpaRepository<PlanTherapy, Long> {
    List<PlanTherapy> findByTreatmentPlanIdOrderBySequenceOrderAsc(Long treatmentPlanId);
}
