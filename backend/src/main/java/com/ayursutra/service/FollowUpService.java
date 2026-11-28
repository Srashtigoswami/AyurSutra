package com.ayursutra.service;

import com.ayursutra.dto.FollowUpCompleteRequest;
import com.ayursutra.dto.FollowUpRequest;
import com.ayursutra.dto.FollowUpResponse;
import com.ayursutra.entity.FollowUp;
import com.ayursutra.entity.Patient;
import com.ayursutra.entity.User;
import com.ayursutra.exception.ResourceNotFoundException;
import com.ayursutra.repository.FollowUpRepository;
import com.ayursutra.repository.PatientRepository;
import com.ayursutra.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FollowUpService {

    private final FollowUpRepository followUpRepository;
    private final PatientRepository patientRepository;
    private final UserRepository userRepository;

    public FollowUpService(FollowUpRepository followUpRepository,
                           PatientRepository patientRepository,
                           UserRepository userRepository) {
        this.followUpRepository = followUpRepository;
        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public FollowUpResponse scheduleFollowUp(FollowUpRequest request, Long physicianId) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + request.getPatientId()));

        User physician = userRepository.findById(physicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Physician not found with id: " + physicianId));

        FollowUp followUp = new FollowUp();
        followUp.setPatient(patient);
        followUp.setPhysician(physician);
        followUp.setScheduledDate(request.getScheduledDate());
        followUp.setFollowUpType(request.getFollowUpType() != null ? request.getFollowUpType() : "IN_CLINIC");
        followUp.setFollowUpNumber(request.getFollowUpNumber());
        followUp.setProtocol(request.getProtocol());
        followUp.setIndication(request.getIndication());
        followUp.setVasBaseline(request.getVasBaseline());
        followUp.setSlrBaseline(request.getSlrBaseline());
        followUp.setNotes(request.getNotes());
        followUp.setStatus(FollowUp.FollowUpStatus.SCHEDULED);

        FollowUp saved = followUpRepository.save(followUp);
        return FollowUpResponse.fromEntity(saved);
    }

    @Transactional(readOnly = true)
    public List<FollowUpResponse> getFollowUps(FollowUp.FollowUpStatus status, LocalDate date, Long patientId) {
        return followUpRepository.findFollowUps(status, date, patientId).stream()
                .map(FollowUpResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public FollowUpResponse getFollowUpById(Long id) {
        FollowUp followUp = followUpRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Follow-up not found with id: " + id));
        return FollowUpResponse.fromEntity(followUp);
    }

    @Transactional
    public FollowUpResponse completeFollowUp(Long id, FollowUpCompleteRequest request) {
        FollowUp followUp = followUpRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Follow-up not found with id: " + id));

        followUp.setVasCurrent(request.getVasCurrent());
        followUp.setReliefPercentage(request.getReliefPercentage());
        followUp.setSlrAngle(request.getSlrAngle());
        followUp.setGaitStatus(request.getGaitStatus());
        followUp.setAgniStatus(request.getAgniStatus());
        followUp.setKosthaStatus(request.getKosthaStatus());
        followUp.setSamsarjanaStep(request.getSamsarjanaStep());
        followUp.setOutcome(request.getOutcome());
        followUp.setNextSteps(request.getNextSteps());
        followUp.setStatus(FollowUp.FollowUpStatus.COMPLETED);
        followUp.setCompletedAt(LocalDateTime.now());

        FollowUp updated = followUpRepository.save(followUp);
        return FollowUpResponse.fromEntity(updated);
    }

    public long getPendingFollowUpCount(LocalDate date) {
        LocalDate queryDate = date != null ? date : LocalDate.now();
        return followUpRepository.countByStatusAndScheduledDate(FollowUp.FollowUpStatus.SCHEDULED, queryDate);
    }
}
