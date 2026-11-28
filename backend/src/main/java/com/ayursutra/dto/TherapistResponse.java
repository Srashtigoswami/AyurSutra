package com.ayursutra.dto;

import com.ayursutra.entity.Therapist;

public class TherapistResponse {

    private Long id;
    private Long userId;
    private String fullName;
    private String specializations;
    private Integer experienceYears;
    private String phone;
    private String certification;
    private String shiftTimings;
    private Integer maxDailySessions;
    private Boolean available;
    private long assignedTodayCount;
    private boolean fatigueSafe;

    public TherapistResponse() {}

    public static TherapistResponse fromEntity(Therapist therapist, long assignedTodayCount) {
        TherapistResponse dto = new TherapistResponse();
        dto.setId(therapist.getId());
        if (therapist.getUser() != null) {
            dto.setUserId(therapist.getUser().getId());
        }
        dto.setFullName(therapist.getFullName());
        dto.setSpecializations(therapist.getSpecializations());
        dto.setExperienceYears(therapist.getExperienceYears());
        dto.setPhone(therapist.getPhone());
        dto.setCertification(therapist.getCertification());
        dto.setShiftTimings(therapist.getShiftTimings());
        dto.setMaxDailySessions(therapist.getMaxDailySessions());
        dto.setAvailable(therapist.getAvailable());
        dto.setAssignedTodayCount(assignedTodayCount);
        dto.setFatigueSafe(assignedTodayCount < (therapist.getMaxDailySessions() != null ? therapist.getMaxDailySessions() : 4));
        return dto;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getSpecializations() { return specializations; }
    public void setSpecializations(String specializations) { this.specializations = specializations; }

    public Integer getExperienceYears() { return experienceYears; }
    public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getCertification() { return certification; }
    public void setCertification(String certification) { this.certification = certification; }

    public String getShiftTimings() { return shiftTimings; }
    public void setShiftTimings(String shiftTimings) { this.shiftTimings = shiftTimings; }

    public Integer getMaxDailySessions() { return maxDailySessions; }
    public void setMaxDailySessions(Integer maxDailySessions) { this.maxDailySessions = maxDailySessions; }

    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }

    public long getAssignedTodayCount() { return assignedTodayCount; }
    public void setAssignedTodayCount(long assignedTodayCount) { this.assignedTodayCount = assignedTodayCount; }

    public boolean isFatigueSafe() { return fatigueSafe; }
    public void setFatigueSafe(boolean fatigueSafe) { this.fatigueSafe = fatigueSafe; }
}
