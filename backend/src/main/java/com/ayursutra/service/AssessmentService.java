package com.ayursutra.service;

import com.ayursutra.dto.AssessmentRequest;
import com.ayursutra.dto.AssessmentResponse;
import com.ayursutra.entity.Assessment;
import com.ayursutra.entity.Patient;
import com.ayursutra.entity.User;
import com.ayursutra.exception.ResourceNotFoundException;
import com.ayursutra.repository.AssessmentRepository;
import com.ayursutra.repository.PatientRepository;
import com.ayursutra.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final PatientRepository patientRepository;
    private final UserRepository userRepository;

    public AssessmentService(AssessmentRepository assessmentRepository,
                             PatientRepository patientRepository,
                             UserRepository userRepository) {
        this.assessmentRepository = assessmentRepository;
        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public AssessmentResponse createAssessment(AssessmentRequest request, Long physicianId) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + request.getPatientId()));

        User physician = userRepository.findById(physicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Physician not found with id: " + physicianId));

        Assessment assessment = new Assessment();
        assessment.setPatient(patient);
        assessment.setPhysician(physician);
        mapRequestToEntity(request, assessment);

        if (Boolean.TRUE.equals(request.getSigned())) {
            assessment.setSigned(true);
            assessment.setSignedAt(LocalDateTime.now());
        }

        Assessment saved = assessmentRepository.save(assessment);
        return AssessmentResponse.fromEntity(saved);
    }

    @Transactional(readOnly = true)
    public AssessmentResponse getAssessmentById(Long id) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment not found with id: " + id));
        return AssessmentResponse.fromEntity(assessment);
    }

    @Transactional(readOnly = true)
    public List<AssessmentResponse> getAssessmentsByPatient(Long patientId) {
        if (!patientRepository.existsById(patientId)) {
            throw new ResourceNotFoundException("Patient not found with id: " + patientId);
        }
        return assessmentRepository.findByPatientIdWithDetails(patientId).stream()
                .map(AssessmentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public AssessmentResponse updateAssessment(Long id, AssessmentRequest request, Long physicianId) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment not found with id: " + id));

        mapRequestToEntity(request, assessment);
        Assessment updated = assessmentRepository.save(assessment);
        return AssessmentResponse.fromEntity(updated);
    }

    @Transactional
    public AssessmentResponse signAssessment(Long id, Long physicianId) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment not found with id: " + id));

        assessment.setSigned(true);
        assessment.setSignedAt(LocalDateTime.now());
        Assessment updated = assessmentRepository.save(assessment);
        return AssessmentResponse.fromEntity(updated);
    }

    public long getSignedAssessmentCount() {
        return assessmentRepository.countBySignedTrue();
    }

    private void mapRequestToEntity(AssessmentRequest request, Assessment assessment) {
        assessment.setPrakriti(request.getPrakriti());
        assessment.setVikriti(request.getVikriti());
        assessment.setVataScore(request.getVataScore());
        assessment.setPittaScore(request.getPittaScore());
        assessment.setKaphaScore(request.getKaphaScore());
        assessment.setNadiGati(request.getNadiGati());
        assessment.setJihva(request.getJihva());
        assessment.setAgniBala(request.getAgniBala());
        assessment.setMedicalHistoryNotes(request.getMedicalHistoryNotes());
        assessment.setAllergies(request.getAllergies());
        assessment.setObservations(request.getObservations());
        if (request.getAssessmentDate() != null) {
            assessment.setAssessmentDate(request.getAssessmentDate());
        }
    }
}
