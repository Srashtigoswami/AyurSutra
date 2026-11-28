package com.ayursutra.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class FollowUpRequest {

    @NotNull(message = "Patient ID is required")
    private Long patientId;

    @NotNull(message = "Scheduled date is required")
    private LocalDate scheduledDate;

    private String followUpType = "IN_CLINIC";
    private String followUpNumber;
    private String protocol;
    private String indication;
    private Double vasBaseline;
    private String slrBaseline;
    private String notes;

    public FollowUpRequest() {}

    // Getters and Setters

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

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

    public Double getVasBaseline() { return vasBaseline; }
    public void setVasBaseline(Double vasBaseline) { this.vasBaseline = vasBaseline; }

    public String getSlrBaseline() { return slrBaseline; }
    public void setSlrBaseline(String slrBaseline) { this.slrBaseline = slrBaseline; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
