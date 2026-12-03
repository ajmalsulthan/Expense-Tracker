package com.example.ExpenseTracker.Service;


import com.example.ExpenseTracker.DTO.*;
import com.example.ExpenseTracker.Exception.ResourceNotFoundException;
import com.example.ExpenseTracker.Model.Transaction;
import com.example.ExpenseTracker.Model.TransactionType;
import com.example.ExpenseTracker.Repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;



import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService{

    @Autowired
    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public List<Transaction> getAllTransactions() {

        return transactionRepository.findAll();
    }

    public Transaction getTransactionById(long id) {

        return transactionRepository.findById(id).orElseThrow(
                ()->new ResourceNotFoundException("Transaction Not Found with ID: "+id)
        );
    }

    public Transaction saveTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    public  boolean deleteTransactionById(long id) {

        if (transactionRepository.existsById(id)) {
            transactionRepository.deleteById(id);
            return true;
        }else {
            return false;
        }

       }

    public Optional<Transaction> replaceTransactionById(
            long id, TransactionPutRequest request) {

        Optional<Transaction> result = transactionRepository.findById(id);

        if (result.isEmpty()) {
            return Optional.empty();
        }

        Transaction exists = result.get();

        exists.setAmount(request.getAmount());
        exists.setType(request.getType());
        exists.setCategory(request.getCategory());
        exists.setDescription(request.getDescription());
        exists.setTransactionDate(request.getTransactionDate());

        return Optional.of(transactionRepository.save(exists));
    }

    public Optional<Transaction> patchTransactionById(long id, TransactionPatchRequest request) {

        Optional<Transaction> result = transactionRepository.findById(id);

        //check whether optional contains transaction
        if(result.isEmpty()) {
            return Optional.empty();// return .empty if empty
        }

        //extract the transaction from optional
        Transaction exists = result.get();

        if(request.getAmount() !=null){
            exists.setAmount(request.getAmount());
        }

        if(request.getType() !=null){
            exists.setType(request.getType());
        }

        if (request.getCategory() != null && !exists.getCategory().isBlank()) {
            exists.setCategory(request.getCategory());
        }

        if (request.getDescription() != null) {
            exists.setDescription(request.getDescription());
        }

        if (request.getTransactionDate() != null) {
            exists.setTransactionDate(request.getTransactionDate());
        }

        return Optional.of(transactionRepository.save(exists));


    }

    public StatisticsResponse getStatistics() {

        BigDecimal income =
                transactionRepository.getTotalByTransactionType(TransactionType.INCOME);

        BigDecimal expense =
                transactionRepository.getTotalByTransactionType(TransactionType.EXPENSE);

        BigDecimal balance = income.subtract(expense);

        long incomeEntries =
                transactionRepository.countByType(TransactionType.INCOME);

        long expenseEntries =
                transactionRepository.countByType(TransactionType.EXPENSE);

        return new StatisticsResponse(
                income,
                expense,
                balance,
                incomeEntries,
                expenseEntries
        );
    }
    public List<CategorySummary> getCategoryWiseExpense() {
        return transactionRepository.getCategoryWiseExpense();
    }







    public Page<Transaction> getAllTransactions(int page ,int size,String sortBy,String direction) {

        if(page<0){
            throw new IllegalArgumentException("Page number cannot be negative");
        }
        if(size<=0){
            throw new IllegalArgumentException("Page size must be greater than zero");
        }

        List<String> allowedSortField=List.of("id","amount","type","category","transactionDate");
        if(!allowedSortField.contains(sortBy)){
            throw new IllegalArgumentException("Invalid sort field : "+sortBy);
        }

        if(!direction.equalsIgnoreCase("asc") && !direction.equalsIgnoreCase("desc")){
            throw new IllegalArgumentException("Invalid sorting direction. Use 'asc' or 'desc'.");
        }
        if (size > 100) {
            throw new IllegalArgumentException(
                    "Page size cannot exceed 100"
            );
        }

        Sort sort = Sort.by(Sort.Direction.fromString(direction), sortBy);

        Pageable pageable= PageRequest.of(page ,size,sort);
        return transactionRepository.findAll(pageable);
    }




}

