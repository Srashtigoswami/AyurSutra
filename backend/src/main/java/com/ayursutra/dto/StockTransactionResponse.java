package com.ayursutra.dto;

import com.ayursutra.entity.MedicineTransaction;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class StockTransactionResponse {

    private Long id;
    private Long medicineId;
    private String medicineName;
    private String transactionType;
    private BigDecimal quantity;
    private String reason;
    private Long performedById;
    private String performedByName;
    private LocalDateTime transactionDate;

    public StockTransactionResponse() {}

    public static StockTransactionResponse fromEntity(MedicineTransaction tx) {
        StockTransactionResponse dto = new StockTransactionResponse();
        dto.setId(tx.getId());
        if (tx.getMedicine() != null) {
            dto.setMedicineId(tx.getMedicine().getId());
            dto.setMedicineName(tx.getMedicine().getName());
        }
        dto.setTransactionType(tx.getTransactionType() != null ? tx.getTransactionType().name() : null);
        dto.setQuantity(tx.getQuantity());
        dto.setReason(tx.getReason());
        if (tx.getPerformedBy() != null) {
            dto.setPerformedById(tx.getPerformedBy().getId());
            dto.setPerformedByName(tx.getPerformedBy().getFullName());
        }
        dto.setTransactionDate(tx.getTransactionDate());
        return dto;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getMedicineId() { return medicineId; }
    public void setMedicineId(Long medicineId) { this.medicineId = medicineId; }

    public String getMedicineName() { return medicineName; }
    public void setMedicineName(String medicineName) { this.medicineName = medicineName; }

    public String getTransactionType() { return transactionType; }
    public void setTransactionType(String transactionType) { this.transactionType = transactionType; }

    public BigDecimal getQuantity() { return quantity; }
    public void setQuantity(BigDecimal quantity) { this.quantity = quantity; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public Long getPerformedById() { return performedById; }
    public void setPerformedById(Long performedById) { this.performedById = performedById; }

    public String getPerformedByName() { return performedByName; }
    public void setPerformedByName(String performedByName) { this.performedByName = performedByName; }

    public LocalDateTime getTransactionDate() { return transactionDate; }
    public void setTransactionDate(LocalDateTime transactionDate) { this.transactionDate = transactionDate; }
}
