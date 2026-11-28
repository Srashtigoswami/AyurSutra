package com.ayursutra.dto;

import jakarta.validation.constraints.NotNull;

public class FollowUpCompleteRequest {

    @NotNull(message = "Current VAS pain score is required")
    private Double vasCurrent;

    private Integer reliefPercentage;
    private String slrAngle;
    private String gaitStatus;
    private String agniStatus;
    private String kosthaStatus;
    private String samsarjanaStep;
    private String outcome;
    private String nextSteps;

    public FollowUpCompleteRequest() {}

    // Getters and Setters

    public Double getVasCurrent() { return vasCurrent; }
    public void setVasCurrent(Double vasCurrent) { this.vasCurrent = vasCurrent; }

    public Integer getReliefPercentage() { return reliefPercentage; }
    public void setReliefPercentage(Integer reliefPercentage) { this.reliefPercentage = reliefPercentage; }

    public String getSlrAngle() { return slrAngle; }
    public void setSlrAngle(String slrAngle) { this.slrAngle = slrAngle; }

    public String getGaitStatus() { return gaitStatus; }
    public void setGaitStatus(String gaitStatus) { this.gaitStatus = gaitStatus; }

    public String getAgniStatus() { return agniStatus; }
    public void setAgniStatus(String agniStatus) { this.agniStatus = agniStatus; }

    public String getKosthaStatus() { return kosthaStatus; }
    public void setKosthaStatus(String kosthaStatus) { this.kosthaStatus = kosthaStatus; }

    public String getSamsarjanaStep() { return samsarjanaStep; }
    public void setSamsarjanaStep(String samsarjanaStep) { this.samsarjanaStep = samsarjanaStep; }

    public String getOutcome() { return outcome; }
    public void setOutcome(String outcome) { this.outcome = outcome; }

    public String getNextSteps() { return nextSteps; }
    public void setNextSteps(String nextSteps) { this.nextSteps = nextSteps; }
}
