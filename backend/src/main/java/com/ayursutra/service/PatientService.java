package com.ayursutra.service;

import com.ayursutra.dto.PatientRequest;
import com.ayursutra.dto.PatientResponse;
import com.ayursutra.entity.Patient;
import com.ayursutra.exception.ResourceNotFoundException;
import com.ayursutra.repository.PatientRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    @Transactional
    public PatientResponse createPatient(PatientRequest request) {
        Patient patient = mapRequestToEntity(request, new Patient());
        patient.setPatientId(generatePatientId());
        Patient saved = patientRepository.save(patient);
        return mapEntityToResponse(saved);
    }

    public Page<PatientResponse> getAllPatients(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return patientRepository.findAll(pageable).map(this::mapEntityToResponse);
    }

    public PatientResponse getPatientById(Long id) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + id));
        return mapEntityToResponse(patient);
    }

    public Page<PatientResponse> searchPatients(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return patientRepository.searchPatients(query.trim(), pageable).map(this::mapEntityToResponse);
    }

    @Transactional
    public PatientResponse updatePatient(Long id, PatientRequest request) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + id));
        mapRequestToEntity(request, patient);
        Patient updated = patientRepository.save(patient);
        return mapEntityToResponse(updated);
    }

    @Transactional
    public void deletePatient(Long id) {
        if (!patientRepository.existsById(id)) {
            throw new ResourceNotFoundException("Patient not found with id: " + id);
        }
        patientRepository.deleteById(id);
    }

    public long getPatientCount() {
        return patientRepository.count();
    }

    // --- Private helpers ---

    private String generatePatientId() {
        Long maxId = patientRepository.findMaxId();
        return String.format("AYS-%05d", maxId + 1);
    }

    private Patient mapRequestToEntity(PatientRequest request, Patient patient) {
        patient.setFirstName(request.getFirstName().trim());
        patient.setLastName(request.getLastName().trim());
        patient.setDateOfBirth(request.getDateOfBirth());
        patient.setGender(Patient.Gender.valueOf(request.getGender().toUpperCase()));
        patient.setPhone(request.getPhone().trim());
        patient.setEmail(request.getEmail());
        patient.setAddress(request.getAddress());
        patient.setEmergencyContactName(request.getEmergencyContactName());
        patient.setEmergencyContactPhone(request.getEmergencyContactPhone());
        patient.setBloodGroup(request.getBloodGroup());
        patient.setMedicalHistory(request.getMedicalHistory());
        patient.setAllergies(request.getAllergies());
        return patient;
    }

    private PatientResponse mapEntityToResponse(Patient patient) {
        PatientResponse response = new PatientResponse();
        response.setId(patient.getId());
        response.setPatientId(patient.getPatientId());
        response.setFirstName(patient.getFirstName());
        response.setLastName(patient.getLastName());
        response.setDateOfBirth(patient.getDateOfBirth());
        response.setGender(patient.getGender().name());
        response.setPhone(patient.getPhone());
        response.setEmail(patient.getEmail());
        response.setAddress(patient.getAddress());
        response.setEmergencyContactName(patient.getEmergencyContactName());
        response.setEmergencyContactPhone(patient.getEmergencyContactPhone());
        response.setBloodGroup(patient.getBloodGroup());
        response.setMedicalHistory(patient.getMedicalHistory());
        response.setAllergies(patient.getAllergies());
        response.setCreatedAt(patient.getCreatedAt());
        response.setUpdatedAt(patient.getUpdatedAt());
        return response;
    }
}
