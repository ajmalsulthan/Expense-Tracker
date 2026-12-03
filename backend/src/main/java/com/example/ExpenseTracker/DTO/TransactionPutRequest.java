package com.example.ExpenseTracker.DTO;

import com.example.ExpenseTracker.Model.TransactionType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;

public class TransactionPutRequest {

    @NotNull(message="Amount cannot be null")
    @DecimalMin(value="0.01",message = "amount must be greater than zero")
    private BigDecimal amount;

    @NotNull(message="Type cannot be null")
    private TransactionType type;

    @NotBlank(message="Category cannot be Blank")
    private String category;

    private String description;

    @NotNull(message="Transaction date cannot be null")
    private LocalDate transactionDate;

    public BigDecimal getAmount() {
        return amount;
    }
    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public TransactionType getType() {
        return type;
    }
    public void setType(TransactionType type) {
        this.type = type;
    }

    public String getCategory() {
        return category;
    }
    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getTransactionDate() {
        return transactionDate;
    }
    public void setTransactionDate(LocalDate transactionDate) {
        this.transactionDate = transactionDate;
    }
}