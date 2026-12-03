package com.example.ExpenseTracker.Model;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

import java.time.LocalDate;


@Entity
@Table(name="Transactions")
public class Transaction {

    @Id
    @GeneratedValue(strategy =GenerationType.IDENTITY)
    private long id;

    @NotNull
    @DecimalMin(value="0.01")
    @Column(nullable=false,precision =12,scale =2)//precision =12(12 digit number) scale=2(2 digit aftre the decimal .00)
    private BigDecimal amount;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable=false)
    private TransactionType type;

    @NotBlank
    @Column(nullable=false)
    private  String category;

    private  String description;

    @NotNull
    @Column(nullable=false)
    private LocalDate transactionDate;

    protected Transaction() {}


    public long getId() {
        return id;
    }
    public void setId(long id) {
        this.id = id;
    }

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
