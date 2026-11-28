package com.ayursutra.dto;

import com.ayursutra.entity.Assessment;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class AssessmentResponse {

    private Long id;
    private Long patientId;
    private String patientName;
    private String patientUhid;
    private Long physicianId;
    private String physicianName;
    private String prakriti;
    private String vikriti;
    private Integer vataScore;
    private Integer pittaScore;
    private Integer kaphaScore;
    private String nadiGati;
    private String jihva;
    private String agniBala;
    private String medicalHistoryNotes;
    private String allergies;
    private String observations;
    private LocalDate assessmentDate;
    private Boolean signed;
    private LocalDateTime signedAt;
    private LocalDateTime createdAt;

    public AssessmentResponse() {}

    public static AssessmentResponse fromEntity(Assessment assessment) {
        AssessmentResponse dto = new AssessmentResponse();
        dto.setId(assessment.getId());
        if (assessment.getPatient() != null) {
            dto.setPatientId(assessment.getPatient().getId());
            dto.setPatientName(assessment.getPatient().getFirstName() + " " + assessment.getPatient().getLastName());
            dto.setPatientUhid(assessment.getPatient().getPatientId());
        }
        if (assessment.getPhysician() != null) {
            dto.setPhysicianId(assessment.getPhysician().getId());
            dto.setPhysicianName(assessment.getPhysician().getFullName());
        }
        dto.setPrakriti(assessment.getPrakriti());
        dto.setVikriti(assessment.getVikriti());
        dto.setVataScore(assessment.getVataScore());
        dto.setPittaScore(assessment.getPittaScore());
        dto.setKaphaScore(assessment.getKaphaScore());
        dto.setNadiGati(assessment.getNadiGati());
        dto.setJihva(assessment.getJihva());
        dto.setAgniBala(assessment.getAgniBala());
        dto.setMedicalHistoryNotes(assessment.getMedicalHistoryNotes());
        dto.setAllergies(assessment.getAllergies());
        dto.setObservations(assessment.getObservations());
        dto.setAssessmentDate(assessment.getAssessmentDate());
        dto.setSigned(assessment.getSigned());
        dto.setSignedAt(assessment.getSignedAt());
        dto.setCreatedAt(assessment.getCreatedAt());
        return dto;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }

    public String getPatientUhid() { return patientUhid; }
    public void setPatientUhid(String patientUhid) { this.patientUhid = patientUhid; }

    public Long getPhysicianId() { return physicianId; }
    public void setPhysicianId(Long physicianId) { this.physicianId = physicianId; }

    public String getPhysicianName() { return physicianName; }
    public void setPhysicianName(String physicianName) { this.physicianName = physicianName; }

    public String getPrakriti() { return prakriti; }
    public void setPrakriti(String prakriti) { this.prakriti = prakriti; }

    public String getVikriti() { return vikriti; }
    public void setVikriti(String vikriti) { this.vikriti = vikriti; }

    public Integer getVataScore() { return vataScore; }
    public void setVataScore(Integer vataScore) { this.vataScore = vataScore; }

    public Integer getPittaScore() { return pittaScore; }
    public void setPittaScore(Integer pittaScore) { this.pittaScore = pittaScore; }

    public Integer getKaphaScore() { return kaphaScore; }
    public void setKaphaScore(Integer kaphaScore) { this.kaphaScore = kaphaScore; }

    public String getNadiGati() { return nadiGati; }
    public void setNadiGati(String nadiGati) { this.nadiGati = nadiGati; }

    public String getJihva() { return jihva; }
    public void setJihva(String jihva) { this.jihva = jihva; }

    public String getAgniBala() { return agniBala; }
    public void setAgniBala(String agniBala) { this.agniBala = agniBala; }

    public String getMedicalHistoryNotes() { return medicalHistoryNotes; }
    public void setMedicalHistoryNotes(String medicalHistoryNotes) { this.medicalHistoryNotes = medicalHistoryNotes; }

    public String getAllergies() { return allergies; }
    public void setAllergies(String allergies) { this.allergies = allergies; }

    public String getObservations() { return observations; }
    public void setObservations(String observations) { this.observations = observations; }

    public LocalDate getAssessmentDate() { return assessmentDate; }
    public void setAssessmentDate(LocalDate assessmentDate) { this.assessmentDate = assessmentDate; }

    public Boolean getSigned() { return signed; }
    public void setSigned(Boolean signed) { this.signed = signed; }

    public LocalDateTime getSignedAt() { return signedAt; }
    public void setSignedAt(LocalDateTime signedAt) { this.signedAt = signedAt; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
