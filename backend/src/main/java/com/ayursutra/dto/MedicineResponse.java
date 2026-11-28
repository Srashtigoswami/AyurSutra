package com.ayursutra.dto;

import com.ayursutra.entity.Medicine;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class MedicineResponse {

    private Long id;
    private String name;
    private String category;
    private String description;
    private String subtext;
    private String batchNumber;
    private String unit;
    private BigDecimal stockQuantity;
    private BigDecimal reorderLevel;
    private String dailyBurnRate;
    private LocalDate expiryDate;
    private String supplierName;
    private String lotStatus;
    private boolean isLowStock;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public MedicineResponse() {}

    public static MedicineResponse fromEntity(Medicine medicine) {
        MedicineResponse dto = new MedicineResponse();
        dto.setId(medicine.getId());
        dto.setName(medicine.getName());
        dto.setCategory(medicine.getCategory());
        dto.setDescription(medicine.getDescription());
        dto.setSubtext(medicine.getSubtext());
        dto.setBatchNumber(medicine.getBatchNumber());
        dto.setUnit(medicine.getUnit());
        dto.setStockQuantity(medicine.getStockQuantity());
        dto.setReorderLevel(medicine.getReorderLevel());
        dto.setDailyBurnRate(medicine.getDailyBurnRate());
        dto.setExpiryDate(medicine.getExpiryDate());
        dto.setSupplierName(medicine.getSupplierName());
        dto.setLotStatus(medicine.getLotStatus());
        if (medicine.getStockQuantity() != null && medicine.getReorderLevel() != null) {
            dto.setLowStock(medicine.getStockQuantity().compareTo(medicine.getReorderLevel()) <= 0);
        }
        dto.setCreatedAt(medicine.getCreatedAt());
        dto.setUpdatedAt(medicine.getUpdatedAt());
        return dto;
    }

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getSubtext() { return subtext; }
    public void setSubtext(String subtext) { this.subtext = subtext; }

    public String getBatchNumber() { return batchNumber; }
    public void setBatchNumber(String batchNumber) { this.batchNumber = batchNumber; }

    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }

    public BigDecimal getStockQuantity() { return stockQuantity; }
    public void setStockQuantity(BigDecimal stockQuantity) { this.stockQuantity = stockQuantity; }

    public BigDecimal getReorderLevel() { return reorderLevel; }
    public void setReorderLevel(BigDecimal reorderLevel) { this.reorderLevel = reorderLevel; }

    public String getDailyBurnRate() { return dailyBurnRate; }
    public void setDailyBurnRate(String dailyBurnRate) { this.dailyBurnRate = dailyBurnRate; }

    public LocalDate getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }

    public String getSupplierName() { return supplierName; }
    public void setSupplierName(String supplierName) { this.supplierName = supplierName; }

    public String getLotStatus() { return lotStatus; }
    public void setLotStatus(String lotStatus) { this.lotStatus = lotStatus; }

    public boolean isLowStock() { return isLowStock; }
    public void setLowStock(boolean lowStock) { isLowStock = lowStock; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
