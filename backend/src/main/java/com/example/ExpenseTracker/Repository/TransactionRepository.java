package com.example.ExpenseTracker.Repository;

import com.example.ExpenseTracker.DTO.CategorySummary;
import com.example.ExpenseTracker.Model.Transaction;
import com.example.ExpenseTracker.Model.TransactionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;


//the repository contract   //tells Spring Data JPA that this repository manages Transaction objects whose IDs are Long.
@Repository
public interface TransactionRepository extends JpaRepository <Transaction,Long> {

        @Query("select coalesce(sum(t.amount),0)from Transaction t where t.type= :type")
        BigDecimal getTotalByTransactionType(@Param("type") TransactionType type);

                                       //TransactionType is the Enum    //type is parameter

        @Query("select new com.example.ExpenseTracker.DTO.CategorySummary(t.category,SUM(t.amount))"
                      +"from Transaction t where t.type='EXPENSE' group by t.category" )
                List<CategorySummary> getCategoryWiseExpense();


        // Count income or expense entries
        long countByType(TransactionType type);


}