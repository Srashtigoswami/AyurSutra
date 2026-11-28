package com.ayursutra.dto;

import com.ayursutra.entity.TreatmentPlan;
import jakarta.validation.constraints.NotNull;

public class PlanStatusUpdateRequest {

    @NotNull(message = "Status is required")
    private TreatmentPlan.PlanStatus status;

    private String notes;

    public PlanStatusUpdateRequest() {}

    public PlanStatusUpdateRequest(TreatmentPlan.PlanStatus status) {
        this.status = status;
    }

    public TreatmentPlan.PlanStatus getStatus() {
        return status;
    }

    public void setStatus(TreatmentPlan.PlanStatus status) {
        this.status = status;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
