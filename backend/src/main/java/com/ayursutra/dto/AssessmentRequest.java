package com.ayursutra.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class AssessmentRequest {

    @NotNull(message = "Patient ID is required")
    private Long patientId;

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

    public AssessmentRequest() {}

    // Getters and Setters

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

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
}
