package com.ayursutra.dto;

import com.ayursutra.entity.TherapySession;
import jakarta.validation.constraints.NotNull;

public class SessionStatusUpdateRequest {

    @NotNull(message = "Status is required")
    private TherapySession.SessionStatus status;

    private String cancellationReason;
    private String notes;

    public SessionStatusUpdateRequest() {}

    public SessionStatusUpdateRequest(TherapySession.SessionStatus status) {
        this.status = status;
    }

    public TherapySession.SessionStatus getStatus() { return status; }
    public void setStatus(TherapySession.SessionStatus status) { this.status = status; }

    public String getCancellationReason() { return cancellationReason; }
    public void setCancellationReason(String cancellationReason) { this.cancellationReason = cancellationReason; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
