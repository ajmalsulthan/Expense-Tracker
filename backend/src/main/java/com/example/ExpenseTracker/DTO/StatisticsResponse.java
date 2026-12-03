package com.example.ExpenseTracker.DTO;

import java.math.BigDecimal;

public class StatisticsResponse {

    private BigDecimal totalIncome;
    private BigDecimal totalExpense;
    private BigDecimal balance;
    long incomeEntries;
    long expenseEntries;

    public StatisticsResponse(BigDecimal totalIncome, BigDecimal totalExpense, BigDecimal balance, long incomeEntries,
                              long expenseEntries) {
        this.totalIncome = totalIncome;
        this.totalExpense = totalExpense;
        this.balance = balance;
        this.incomeEntries = incomeEntries;
        this.expenseEntries = expenseEntries;
    }

    public BigDecimal getTotalIncome() {
        return totalIncome;
    }
    public void setTotalIncome(BigDecimal totalIncome) {
        this.totalIncome = totalIncome;
    }
    public BigDecimal getTotalExpense() {
        return totalExpense;
    }
    public void setTotalExpense(BigDecimal totalExpense) {
        this.totalExpense = totalExpense;
    }
    public BigDecimal getBalance() {
        return balance;
    }
    public void setBalance(BigDecimal balance) {
        this.balance = balance;
    }
    public long getIncomeEntries() {return incomeEntries;}
    public long getExpenseEntries() {return expenseEntries;}

}

