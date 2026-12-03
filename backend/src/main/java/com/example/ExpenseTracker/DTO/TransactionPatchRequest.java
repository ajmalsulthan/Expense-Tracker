package com.example.ExpenseTracker.DTO;

import com.example.ExpenseTracker.Model.TransactionType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public class TransactionPatchRequest {

    @DecimalMin(value="0.01",message = "Amount must be greater than zero")
    private BigDecimal amount;

    private TransactionType type;

    @Size(min=1,message = "Category cannot be Blank")
    private  String category;

    private  String description;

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
