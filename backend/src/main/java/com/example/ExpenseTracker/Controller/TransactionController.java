package com.example.ExpenseTracker.Controller;

import com.example.ExpenseTracker.DTO.*;
import com.example.ExpenseTracker.Model.Transaction;
import com.example.ExpenseTracker.Service.TransactionService;
import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.web.bind.annotation.CrossOrigin;
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://expense-tracker-p380506at-ajmal-ce82.vercel.app",
        "https://expense-tracker-bice-sigma-16.vercel.app"
})
@RestController
@RequestMapping("/api/transactions")
public class TransactionController{

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService){
       this.transactionService =transactionService;
    }


    @GetMapping("/{id}")
    public ResponseEntity<Transaction> getTransactionById(@PathVariable long id){
        Transaction transaction =
                transactionService.getTransactionById(id);

            return ResponseEntity.ok(transaction);


    }

    @PostMapping
    public Transaction createTransaction(@Valid @RequestBody Transaction transaction){

        return transactionService.saveTransaction(transaction);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransactionById(@PathVariable long id){

       if (transactionService.deleteTransactionById(id)){
           return ResponseEntity.noContent().build();
       }
       else  {
           return ResponseEntity.notFound().build();
       }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> replaceTransaction(
            @PathVariable long id,
            @Valid @RequestBody TransactionPutRequest request) {

        Optional<Transaction> transaction =
                transactionService.replaceTransactionById(id, request);



                 if (transaction.isPresent()) {
                        return ResponseEntity.ok(transaction.get());
                } else {
                     return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Transaction not found with ID: "+id);
                    }

    }

    @PatchMapping("/{id}")
    public ResponseEntity<?> updateTransaction(@PathVariable long id, @Valid @RequestBody TransactionPatchRequest request){

        Optional<Transaction> transaction=transactionService.patchTransactionById(id, request);

        if (transaction.isPresent()) {
            return ResponseEntity.ok(transaction.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Transaction not found with ID: "+id);
        }
    }

    /*
    ? is called a wildcard.
    It allows the response body to contain different types.
    Success: returns a Transaction object.
    Failure: returns a String message.
    */

    @GetMapping("/statistics/summary")
    public ResponseEntity<StatisticsResponse> getTransactionsSummary(){
        return ResponseEntity.ok(transactionService.getStatistics());
    }

    @GetMapping("/statistics/categories")
    public ResponseEntity<List<CategorySummary>> getTransactionsCategories(){
        return ResponseEntity.ok(transactionService.getCategoryWiseExpense());
    }
    

    @GetMapping
    public ResponseEntity<Page<Transaction>> getAllTransactions(
            @RequestParam(defaultValue = "0")int page,
            @RequestParam(defaultValue = "5")int size,
            @RequestParam(defaultValue = "id")String sortBy,
            @RequestParam(defaultValue = "asc")String direction
    ){
        return ResponseEntity.ok(
                transactionService.getAllTransactions(page,size,sortBy,direction));
    }



}