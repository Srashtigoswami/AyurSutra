package com.ayursutra.dto;

import com.ayursutra.entity.TherapySession;
import java.time.LocalDate;
import java.time.LocalTime;

public class SessionResponse {

    private Long id;
    private Long treatmentPlanId;
    private String planCode;
    private Long planTherapyId;
    private String therapyType;
    private Long patientId;
    private String patientName;
    private String patientUhid;
    private Long therapistId;
    private String therapistName;
    private Long roomId;
    private String roomName;
    private LocalDate sessionDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String status;
    private String cancellationReason;
    private String notes;

    public SessionResponse() {}

    public static SessionResponse fromEntity(TherapySession session) {
        SessionResponse dto = new SessionResponse();
        dto.setId(session.getId());
        if (session.getTreatmentPlan() != null) {
            dto.setTreatmentPlanId(session.getTreatmentPlan().getId());
            dto.setPlanCode(session.getTreatmentPlan().getPlanCode());
        }
        if (session.getPlanTherapy() != null) {
            dto.setPlanTherapyId(session.getPlanTherapy().getId());
            dto.setTherapyType(session.getPlanTherapy().getTherapyType() != null ? session.getPlanTherapy().getTherapyType().name() : null);
        }
        if (session.getPatient() != null) {
            dto.setPatientId(session.getPatient().getId());
            dto.setPatientName(session.getPatient().getFirstName() + " " + session.getPatient().getLastName());
            dto.setPatientUhid(session.getPatient().getPatientId());
        }
        if (session.getTherapist() != null) {
            dto.setTherapistId(session.getTherapist().getId());
            dto.setTherapistName(session.getTherapist().getFullName());
        }
        if (session.getRoom() != null) {
            dto.setRoomId(session.getRoom().getId());
            dto.setRoomName(session.getRoom().getRoomName());
        }
        dto.setSessionDate(session.getSessionDate());
        dto.setStartTime(session.getStartTime());
        dto.setEndTime(session.getEndTime());
        dto.setStatus(session.getStatus() != null ? session.getStatus().name() : null);
        dto.setCancellationReason(session.getCancellationReason());
        dto.setNotes(session.getNotes());
        return dto;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getTreatmentPlanId() { return treatmentPlanId; }
    public void setTreatmentPlanId(Long treatmentPlanId) { this.treatmentPlanId = treatmentPlanId; }

    public String getPlanCode() { return planCode; }
    public void setPlanCode(String planCode) { this.planCode = planCode; }

    public Long getPlanTherapyId() { return planTherapyId; }
    public void setPlanTherapyId(Long planTherapyId) { this.planTherapyId = planTherapyId; }

    public String getTherapyType() { return therapyType; }
    public void setTherapyType(String therapyType) { this.therapyType = therapyType; }

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }

    public String getPatientUhid() { return patientUhid; }
    public void setPatientUhid(String patientUhid) { this.patientUhid = patientUhid; }

    public Long getTherapistId() { return therapistId; }
    public void setTherapistId(Long therapistId) { this.therapistId = therapistId; }

    public String getTherapistName() { return therapistName; }
    public void setTherapistName(String therapistName) { this.therapistName = therapistName; }

    public Long getRoomId() { return roomId; }
    public void setRoomId(Long roomId) { this.roomId = roomId; }

    public String getRoomName() { return roomName; }
    public void setRoomName(String roomName) { this.roomName = roomName; }

    public LocalDate getSessionDate() { return sessionDate; }
    public void setSessionDate(LocalDate sessionDate) { this.sessionDate = sessionDate; }

    public LocalTime getStartTime() { return startTime; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }

    public LocalTime getEndTime() { return endTime; }
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCancellationReason() { return cancellationReason; }
    public void setCancellationReason(String cancellationReason) { this.cancellationReason = cancellationReason; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
