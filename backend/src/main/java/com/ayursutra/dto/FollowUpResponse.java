package com.ayursutra.dto;

import com.ayursutra.entity.FollowUp;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class FollowUpResponse {

    private Long id;
    private Long patientId;
    private String patientName;
    private String patientUhid;
    private Integer patientAge;
    private String patientGender;
    private Long physicianId;
    private String physicianName;
    private LocalDate scheduledDate;
    private String followUpType;
    private String followUpNumber;
    private String protocol;
    private String indication;
    private Double vasCurrent;
    private Double vasBaseline;
    private Integer reliefPercentage;
    private String slrAngle;
    private String slrBaseline;
    private String gaitStatus;
    private String agniStatus;
    private String kosthaStatus;
    private String samsarjanaStep;
    private String notes;
    private String outcome;
    private String nextSteps;
    private String status;
    private LocalDateTime completedAt;
    private LocalDateTime createdAt;

    public FollowUpResponse() {}

    public static FollowUpResponse fromEntity(FollowUp f) {
        FollowUpResponse dto = new FollowUpResponse();
        dto.setId(f.getId());
        if (f.getPatient() != null) {
            dto.setPatientId(f.getPatient().getId());
            dto.setPatientName(f.getPatient().getFirstName() + " " + f.getPatient().getLastName());
            dto.setPatientUhid(f.getPatient().getPatientId());
            if (f.getPatient().getDateOfBirth() != null) {
                dto.setPatientAge(LocalDate.now().getYear() - f.getPatient().getDateOfBirth().getYear());
            }
            if (f.getPatient().getGender() != null) {
                dto.setPatientGender(f.getPatient().getGender().name());
            }
        }
        if (f.getPhysician() != null) {
            dto.setPhysicianId(f.getPhysician().getId());
            dto.setPhysicianName(f.getPhysician().getFullName());
        }
        dto.setScheduledDate(f.getScheduledDate());
        dto.setFollowUpType(f.getFollowUpType());
        dto.setFollowUpNumber(f.getFollowUpNumber());
        dto.setProtocol(f.getProtocol());
        dto.setIndication(f.getIndication());
        dto.setVasCurrent(f.getVasCurrent());
        dto.setVasBaseline(f.getVasBaseline());
        dto.setReliefPercentage(f.getReliefPercentage());
        dto.setSlrAngle(f.getSlrAngle());
        dto.setSlrBaseline(f.getSlrBaseline());
        dto.setGaitStatus(f.getGaitStatus());
        dto.setAgniStatus(f.getAgniStatus());
        dto.setKosthaStatus(f.getKosthaStatus());
        dto.setSamsarjanaStep(f.getSamsarjanaStep());
        dto.setNotes(f.getNotes());
        dto.setOutcome(f.getOutcome());
        dto.setNextSteps(f.getNextSteps());
        dto.setStatus(f.getStatus() != null ? f.getStatus().name() : null);
        dto.setCompletedAt(f.getCompletedAt());
        dto.setCreatedAt(f.getCreatedAt());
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

    public Integer getPatientAge() { return patientAge; }
    public void setPatientAge(Integer patientAge) { this.patientAge = patientAge; }

    public String getPatientGender() { return patientGender; }
    public void setPatientGender(String patientGender) { this.patientGender = patientGender; }

    public Long getPhysicianId() { return physicianId; }
    public void setPhysicianId(Long physicianId) { this.physicianId = physicianId; }

    public String getPhysicianName() { return physicianName; }
    public void setPhysicianName(String physicianName) { this.physicianName = physicianName; }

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

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
