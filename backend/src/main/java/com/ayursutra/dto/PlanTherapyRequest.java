package com.ayursutra.dto;

import com.ayursutra.entity.PlanTherapy;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class PlanTherapyRequest {

    @NotNull(message = "Therapy type is required")
    private PlanTherapy.TherapyType therapyType;

    private String karmaPhase;
    private Integer sequenceOrder = 1;
    private LocalDate plannedStartDate;
    private LocalDate plannedEndDate;
    private Integer durationMinutes = 45;
    private String frequency;
    private String instructions;

    public PlanTherapyRequest() {}

    // Getters and Setters

    public PlanTherapy.TherapyType getTherapyType() { return therapyType; }
    public void setTherapyType(PlanTherapy.TherapyType therapyType) { this.therapyType = therapyType; }

    public String getKarmaPhase() { return karmaPhase; }
    public void setKarmaPhase(String karmaPhase) { this.karmaPhase = karmaPhase; }

    public Integer getSequenceOrder() { return sequenceOrder; }
    public void setSequenceOrder(Integer sequenceOrder) { this.sequenceOrder = sequenceOrder; }

    public LocalDate getPlannedStartDate() { return plannedStartDate; }
    public void setPlannedStartDate(LocalDate plannedStartDate) { this.plannedStartDate = plannedStartDate; }

    public LocalDate getPlannedEndDate() { return plannedEndDate; }
    public void setPlannedEndDate(LocalDate plannedEndDate) { this.plannedEndDate = plannedEndDate; }

    public Integer getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }

    public String getFrequency() { return frequency; }
    public void setFrequency(String frequency) { this.frequency = frequency; }

    public String getInstructions() { return instructions; }
    public void setInstructions(String instructions) { this.instructions = instructions; }
}
