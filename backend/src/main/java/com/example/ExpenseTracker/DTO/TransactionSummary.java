package com.example.ExpenseTracker.DTO;

import java.math.BigDecimal;
import java.util.List;

public class TransactionSummary {

    private BigDecimal totalIncome;
    private BigDecimal totalExpense;
    private BigDecimal netBalance;
    private List<CategorySummary>  categorySummery;

    public TransactionSummary(BigDecimal totalIncome, BigDecimal totalExpense,BigDecimal netBalance, List<CategorySummary> categorySummery) {

        this.totalIncome = totalIncome;
        this.totalExpense = totalExpense;
        this.netBalance = netBalance;
        this.categorySummery = categorySummery;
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
    public BigDecimal getNetBalance() {
        return netBalance;
    }
    public void setNetBalance(BigDecimal netBalance) {
        this.netBalance = netBalance;
    }
    public List<CategorySummary> getCategorySummery() {
        return categorySummery;
    }
    public void setCategorySummery(List<CategorySummary> categorySummery) {
        this.categorySummery = categorySummery;
    }


}
