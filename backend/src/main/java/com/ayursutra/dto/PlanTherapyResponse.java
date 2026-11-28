package com.ayursutra.dto;

import com.ayursutra.entity.PlanTherapy;
import java.time.LocalDate;

public class PlanTherapyResponse {

    private Long id;
    private String therapyType;
    private String karmaPhase;
    private Integer sequenceOrder;
    private LocalDate plannedStartDate;
    private LocalDate plannedEndDate;
    private Integer durationMinutes;
    private String frequency;
    private String instructions;

    public PlanTherapyResponse() {}

    public static PlanTherapyResponse fromEntity(PlanTherapy therapy) {
        PlanTherapyResponse dto = new PlanTherapyResponse();
        dto.setId(therapy.getId());
        dto.setTherapyType(therapy.getTherapyType() != null ? therapy.getTherapyType().name() : null);
        dto.setKarmaPhase(therapy.getKarmaPhase());
        dto.setSequenceOrder(therapy.getSequenceOrder());
        dto.setPlannedStartDate(therapy.getPlannedStartDate());
        dto.setPlannedEndDate(therapy.getPlannedEndDate());
        dto.setDurationMinutes(therapy.getDurationMinutes());
        dto.setFrequency(therapy.getFrequency());
        dto.setInstructions(therapy.getInstructions());
        return dto;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTherapyType() { return therapyType; }
    public void setTherapyType(String therapyType) { this.therapyType = therapyType; }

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
