package com.ayursutra.repository;

import com.ayursutra.entity.Therapist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TherapistRepository extends JpaRepository<Therapist, Long> {
    Optional<Therapist> findByUserId(Long userId);
    List<Therapist> findByAvailableTrue();
    long countByAvailableTrue();
}
