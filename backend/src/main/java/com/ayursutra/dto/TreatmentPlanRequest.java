package com.ayursutra.dto;

import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;

public class TreatmentPlanRequest {

    @NotNull(message = "Patient ID is required")
    private Long patientId;

    private Long assessmentId;
    private String diagnosisSummary;
    private String notes;
    private List<PlanTherapyRequest> therapies = new ArrayList<>();

    public TreatmentPlanRequest() {}

    // Getters and Setters

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

    public Long getAssessmentId() { return assessmentId; }
    public void setAssessmentId(Long assessmentId) { this.assessmentId = assessmentId; }

    public String getDiagnosisSummary() { return diagnosisSummary; }
    public void setDiagnosisSummary(String diagnosisSummary) { this.diagnosisSummary = diagnosisSummary; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public List<PlanTherapyRequest> getTherapies() { return therapies; }
    public void setTherapies(List<PlanTherapyRequest> therapies) { this.therapies = therapies; }
}
