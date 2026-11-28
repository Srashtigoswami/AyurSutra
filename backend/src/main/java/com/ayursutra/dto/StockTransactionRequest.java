package com.ayursutra.dto;

import com.ayursutra.entity.MedicineTransaction;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class StockTransactionRequest {

    @NotNull(message = "Transaction type is required (ADDITION or DEDUCTION)")
    private MedicineTransaction.TransactionType transactionType;

    @NotNull(message = "Quantity is required")
    private BigDecimal quantity;

    private String reason;

    public StockTransactionRequest() {}

    public StockTransactionRequest(MedicineTransaction.TransactionType transactionType, BigDecimal quantity, String reason) {
        this.transactionType = transactionType;
        this.quantity = quantity;
        this.reason = reason;
    }

    public MedicineTransaction.TransactionType getTransactionType() { return transactionType; }
    public void setTransactionType(MedicineTransaction.TransactionType transactionType) { this.transactionType = transactionType; }

    public BigDecimal getQuantity() { return quantity; }
    public void setQuantity(BigDecimal quantity) { this.quantity = quantity; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
}
