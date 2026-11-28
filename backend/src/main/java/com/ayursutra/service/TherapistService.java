package com.ayursutra.service;

import com.ayursutra.dto.TherapistResponse;
import com.ayursutra.entity.Therapist;
import com.ayursutra.exception.ResourceNotFoundException;
import com.ayursutra.repository.TherapistRepository;
import com.ayursutra.repository.TherapySessionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TherapistService {

    private final TherapistRepository therapistRepository;
    private final TherapySessionRepository sessionRepository;

    public TherapistService(TherapistRepository therapistRepository,
                            TherapySessionRepository sessionRepository) {
        this.therapistRepository = therapistRepository;
        this.sessionRepository = sessionRepository;
    }

    @Transactional(readOnly = true)
    public List<TherapistResponse> getAllTherapists(LocalDate date) {
        LocalDate queryDate = date != null ? date : LocalDate.now();
        return therapistRepository.findAll().stream()
                .map(t -> {
                    long count = sessionRepository.countTherapistSessionsOnDate(t.getId(), queryDate);
                    return TherapistResponse.fromEntity(t, count);
                })
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public TherapistResponse getTherapistById(Long id, LocalDate date) {
        Therapist therapist = therapistRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Therapist not found with id: " + id));
        LocalDate queryDate = date != null ? date : LocalDate.now();
        long count = sessionRepository.countTherapistSessionsOnDate(therapist.getId(), queryDate);
        return TherapistResponse.fromEntity(therapist, count);
    }

    public long getAvailableTherapistCount() {
        return therapistRepository.countByAvailableTrue();
    }
}
