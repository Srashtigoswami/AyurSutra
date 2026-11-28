package com.ayursutra.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "follow_ups", indexes = {
    @Index(name = "idx_fu_patient", columnList = "patient_id"),
    @Index(name = "idx_fu_date", columnList = "scheduled_date"),
    @Index(name = "idx_fu_status", columnList = "status")
})
public class FollowUp {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "physician_id", nullable = false)
    private User physician;

    @Column(name = "scheduled_date", nullable = false)
    private LocalDate scheduledDate;

    @Column(name = "follow_up_type", length = 50)
    private String followUpType = "IN_CLINIC"; // IN_CLINIC, TELE_AYUSH, AUDIO_REVIEW

    @Column(name = "follow_up_number", length = 50)
    private String followUpNumber;

    @Column(length = 150)
    private String protocol;

    @Column(length = 150)
    private String indication;

    @Column(name = "vas_current")
    private Double vasCurrent;

    @Column(name = "vas_baseline")
    private Double vasBaseline;

    @Column(name = "relief_percentage")
    private Integer reliefPercentage;

    @Column(name = "slr_angle", length = 50)
    private String slrAngle;

    @Column(name = "slr_baseline", length = 50)
    private String slrBaseline;

    @Column(name = "gait_status", length = 100)
    private String gaitStatus;

    @Column(name = "agni_status", length = 50)
    private String agniStatus; // SAMA, VISHAMA, TIKSHNA, MANDA

    @Column(name = "kostha_status", length = 150)
    private String kosthaStatus;

    @Column(name = "samsarjana_step", length = 150)
    private String samsarjanaStep;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(columnDefinition = "TEXT")
    private String outcome;

    @Column(name = "next_steps", columnDefinition = "TEXT")
    private String nextSteps;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private FollowUpStatus status = FollowUpStatus.SCHEDULED;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public enum FollowUpStatus {
        SCHEDULED, COMPLETED, MISSED, CANCELLED
    }

    public FollowUp() {}

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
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

    public LocalDate getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(LocalDate scheduledDate) { this.scheduledDate = scheduledDate; }

    public String getFollowUpType() { return followUpType; }
    public void setFollowUpType(String followUpType) { this.followUpType = followUpType; }

    public String getFollowUpNumber() { return followUpNumber; }
    public void setFollowUpNumber(String followUpNumber) { this.followUpNumber = followUpNumber; }

    public String getProtocol() { return protocol; }
    public void setProtocol(String protocol) { this.protocol = protocol; }

    public String getIndication() { return indication; }
    public void setIndication(String indication) { this.indication = indication; }

    public Double getVasCurrent() { return vasCurrent; }
    public void setVasCurrent(Double vasCurrent) { this.vasCurrent = vasCurrent; }

    public Double getVasBaseline() { return vasBaseline; }
    public void setVasBaseline(Double vasBaseline) { this.vasBaseline = vasBaseline; }

    public Integer getReliefPercentage() { return reliefPercentage; }
    public void setReliefPercentage(Integer reliefPercentage) { this.reliefPercentage = reliefPercentage; }

    public String getSlrAngle() { return slrAngle; }
    public void setSlrAngle(String slrAngle) { this.slrAngle = slrAngle; }

    public String getSlrBaseline() { return slrBaseline; }
    public void setSlrBaseline(String slrBaseline) { this.slrBaseline = slrBaseline; }

    public String getGaitStatus() { return gaitStatus; }
    public void setGaitStatus(String gaitStatus) { this.gaitStatus = gaitStatus; }

    public String getAgniStatus() { return agniStatus; }
    public void setAgniStatus(String agniStatus) { this.agniStatus = agniStatus; }

    public String getKosthaStatus() { return kosthaStatus; }
    public void setKosthaStatus(String kosthaStatus) { this.kosthaStatus = kosthaStatus; }

    public String getSamsarjanaStep() { return samsarjanaStep; }
    public void setSamsarjanaStep(String samsarjanaStep) { this.samsarjanaStep = samsarjanaStep; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public String getOutcome() { return outcome; }
    public void setOutcome(String outcome) { this.outcome = outcome; }

    public String getNextSteps() { return nextSteps; }
    public void setNextSteps(String nextSteps) { this.nextSteps = nextSteps; }

    public FollowUpStatus getStatus() { return status; }
    public void setStatus(FollowUpStatus status) { this.status = status; }

    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
