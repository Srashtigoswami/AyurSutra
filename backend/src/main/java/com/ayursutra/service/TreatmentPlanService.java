package com.ayursutra.service;

import com.ayursutra.dto.PlanStatusUpdateRequest;
import com.ayursutra.dto.PlanTherapyRequest;
import com.ayursutra.dto.TreatmentPlanRequest;
import com.ayursutra.dto.TreatmentPlanResponse;
import com.ayursutra.entity.*;
import com.ayursutra.exception.ResourceNotFoundException;
import com.ayursutra.repository.AssessmentRepository;
import com.ayursutra.repository.PatientRepository;
import com.ayursutra.repository.TreatmentPlanRepository;
import com.ayursutra.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TreatmentPlanService {

    private final TreatmentPlanRepository treatmentPlanRepository;
    private final PatientRepository patientRepository;
    private final AssessmentRepository assessmentRepository;
    private final UserRepository userRepository;

    public TreatmentPlanService(TreatmentPlanRepository treatmentPlanRepository,
                                PatientRepository patientRepository,
                                AssessmentRepository assessmentRepository,
                                UserRepository userRepository) {
        this.treatmentPlanRepository = treatmentPlanRepository;
        this.patientRepository = patientRepository;
        this.assessmentRepository = assessmentRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public TreatmentPlanResponse createPlan(TreatmentPlanRequest request, Long physicianId) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + request.getPatientId()));

        User physician = userRepository.findById(physicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Physician not found with id: " + physicianId));

        TreatmentPlan plan = new TreatmentPlan();
        plan.setPatient(patient);
        plan.setPhysician(physician);
        plan.setDiagnosisSummary(request.getDiagnosisSummary());
        plan.setNotes(request.getNotes());
        plan.setStatus(TreatmentPlan.PlanStatus.DRAFT);
        plan.setPlanCode(generatePlanCode());

        if (request.getAssessmentId() != null) {
            Assessment assessment = assessmentRepository.findById(request.getAssessmentId()).orElse(null);
            plan.setAssessment(assessment);
        }

        if (request.getTherapies() != null) {
            for (int i = 0; i < request.getTherapies().size(); i++) {
                PlanTherapyRequest tr = request.getTherapies().get(i);
                PlanTherapy therapy = new PlanTherapy();
                therapy.setTherapyType(tr.getTherapyType());
                therapy.setKarmaPhase(tr.getKarmaPhase());
                therapy.setSequenceOrder(tr.getSequenceOrder() != null ? tr.getSequenceOrder() : (i + 1));
                therapy.setPlannedStartDate(tr.getPlannedStartDate());
                therapy.setPlannedEndDate(tr.getPlannedEndDate());
                therapy.setDurationMinutes(tr.getDurationMinutes() != null ? tr.getDurationMinutes() : 45);
                therapy.setFrequency(tr.getFrequency());
                therapy.setInstructions(tr.getInstructions());
                plan.addTherapy(therapy);
            }
        }

        TreatmentPlan saved = treatmentPlanRepository.save(plan);
        return TreatmentPlanResponse.fromEntity(saved);
    }

    @Transactional(readOnly = true)
    public TreatmentPlanResponse getPlanById(Long id) {
        TreatmentPlan plan = treatmentPlanRepository.findByIdWithTherapies(id)
                .orElseThrow(() -> new ResourceNotFoundException("Treatment plan not found with id: " + id));
        return TreatmentPlanResponse.fromEntity(plan);
    }

    @Transactional(readOnly = true)
    public List<TreatmentPlanResponse> getPlansByPatient(Long patientId) {
        if (!patientRepository.existsById(patientId)) {
            throw new ResourceNotFoundException("Patient not found with id: " + patientId);
        }
        return treatmentPlanRepository.findByPatientId(patientId).stream()
                .map(TreatmentPlanResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public TreatmentPlanResponse updatePlan(Long id, TreatmentPlanRequest request) {
        TreatmentPlan plan = treatmentPlanRepository.findByIdWithTherapies(id)
                .orElseThrow(() -> new ResourceNotFoundException("Treatment plan not found with id: " + id));

        plan.setDiagnosisSummary(request.getDiagnosisSummary());
        plan.setNotes(request.getNotes());

        if (request.getAssessmentId() != null) {
            Assessment assessment = assessmentRepository.findById(request.getAssessmentId()).orElse(null);
            plan.setAssessment(assessment);
        }

        TreatmentPlan updated = treatmentPlanRepository.save(plan);
        return TreatmentPlanResponse.fromEntity(updated);
    }

    @Transactional
    public TreatmentPlanResponse updateStatus(Long id, PlanStatusUpdateRequest request, Long actingUserId) {
        TreatmentPlan plan = treatmentPlanRepository.findByIdWithTherapies(id)
                .orElseThrow(() -> new ResourceNotFoundException("Treatment plan not found with id: " + id));

        User actingUser = userRepository.findById(actingUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + actingUserId));

        TreatmentPlan.PlanStatus newStatus = request.getStatus();

        // Enforce physician approval authorization
        if (newStatus == TreatmentPlan.PlanStatus.APPROVED) {
            if (actingUser.getRole() != User.Role.PHYSICIAN && actingUser.getRole() != User.Role.ADMIN) {
                throw new IllegalArgumentException("Only a licensed Physician or Administrator can authorize and approve treatment plans");
            }
            plan.setApprovedAt(LocalDateTime.now());
            plan.setApprovedBy(actingUser);
        }

        plan.setStatus(newStatus);
        if (request.getNotes() != null) {
            plan.setNotes(request.getNotes());
        }

        TreatmentPlan updated = treatmentPlanRepository.save(plan);
        return TreatmentPlanResponse.fromEntity(updated);
    }

    private String generatePlanCode() {
        Long maxId = treatmentPlanRepository.findMaxId();
        int year = LocalDate.now().getYear();
        return String.format("TX-%d-%04d", year, maxId + 1);
    }
}
