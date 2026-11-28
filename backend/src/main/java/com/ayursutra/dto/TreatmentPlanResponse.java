package com.ayursutra.dto;

import com.ayursutra.entity.TreatmentPlan;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class TreatmentPlanResponse {

    private Long id;
    private String planCode;
    private Long patientId;
    private String patientName;
    private String patientUhid;
    private Long assessmentId;
    private Long physicianId;
    private String physicianName;
    private String diagnosisSummary;
    private String status;
    private String notes;
    private LocalDateTime approvedAt;
    private String approvedByName;
    private List<PlanTherapyResponse> therapies = new ArrayList<>();
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public TreatmentPlanResponse() {}

    public static TreatmentPlanResponse fromEntity(TreatmentPlan plan) {
        TreatmentPlanResponse dto = new TreatmentPlanResponse();
        dto.setId(plan.getId());
        dto.setPlanCode(plan.getPlanCode());
        if (plan.getPatient() != null) {
            dto.setPatientId(plan.getPatient().getId());
            dto.setPatientName(plan.getPatient().getFirstName() + " " + plan.getPatient().getLastName());
            dto.setPatientUhid(plan.getPatient().getPatientId());
        }
        if (plan.getAssessment() != null) {
            dto.setAssessmentId(plan.getAssessment().getId());
        }
        if (plan.getPhysician() != null) {
            dto.setPhysicianId(plan.getPhysician().getId());
            dto.setPhysicianName(plan.getPhysician().getFullName());
        }
        dto.setDiagnosisSummary(plan.getDiagnosisSummary());
        dto.setStatus(plan.getStatus() != null ? plan.getStatus().name() : null);
        dto.setNotes(plan.getNotes());
        dto.setApprovedAt(plan.getApprovedAt());
        if (plan.getApprovedBy() != null) {
            dto.setApprovedByName(plan.getApprovedBy().getFullName());
        }
        if (plan.getTherapies() != null) {
            dto.setTherapies(plan.getTherapies().stream()
                    .map(PlanTherapyResponse::fromEntity)
                    .collect(Collectors.toList()));
        }
        dto.setCreatedAt(plan.getCreatedAt());
        dto.setUpdatedAt(plan.getUpdatedAt());
        return dto;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPlanCode() { return planCode; }
    public void setPlanCode(String planCode) { this.planCode = planCode; }

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }

    public String getPatientUhid() { return patientUhid; }
    public void setPatientUhid(String patientUhid) { this.patientUhid = patientUhid; }

    public Long getAssessmentId() { return assessmentId; }
    public void setAssessmentId(Long assessmentId) { this.assessmentId = assessmentId; }

    public Long getPhysicianId() { return physicianId; }
    public void setPhysicianId(Long physicianId) { this.physicianId = physicianId; }

    public String getPhysicianName() { return physicianName; }
    public void setPhysicianName(String physicianName) { this.physicianName = physicianName; }

    public String getDiagnosisSummary() { return diagnosisSummary; }
    public void setDiagnosisSummary(String diagnosisSummary) { this.diagnosisSummary = diagnosisSummary; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public LocalDateTime getApprovedAt() { return approvedAt; }
    public void setApprovedAt(LocalDateTime approvedAt) { this.approvedAt = approvedAt; }

    public String getApprovedByName() { return approvedByName; }
    public void setApprovedByName(String approvedByName) { this.approvedByName = approvedByName; }

    public List<PlanTherapyResponse> getTherapies() { return therapies; }
    public void setTherapies(List<PlanTherapyResponse> therapies) { this.therapies = therapies; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
