package com.ayursutra.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "assessments", indexes = {
    @Index(name = "idx_assessments_patient", columnList = "patient_id"),
    @Index(name = "idx_assessments_physician", columnList = "physician_id")
})
public class Assessment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "physician_id", nullable = false)
    private User physician;

    @Column(length = 100)
    private String prakriti;

    @Column(length = 100)
    private String vikriti;

    @Column(name = "vata_score")
    private Integer vataScore;

    @Column(name = "pitta_score")
    private Integer pittaScore;

    @Column(name = "kapha_score")
    private Integer kaphaScore;

    @Column(name = "nadi_gati", length = 150)
    private String nadiGati;

    @Column(length = 150)
    private String jihva;

    @Column(name = "agni_bala", length = 100)
    private String agniBala;

    @Column(name = "medical_history_notes", columnDefinition = "TEXT")
    private String medicalHistoryNotes;

    @Column(columnDefinition = "TEXT")
    private String allergies;

    @Column(columnDefinition = "TEXT")
    private String observations;

    @Column(name = "assessment_date", nullable = false)
    private LocalDate assessmentDate;

    @Column(nullable = false)
    private Boolean signed = false;

    @Column(name = "signed_at")
    private LocalDateTime signedAt;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (assessmentDate == null) {
            assessmentDate = LocalDate.now();
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }

    public User getPhysician() { return physician; }
    public void setPhysician(User physician) { this.physician = physician; }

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

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
