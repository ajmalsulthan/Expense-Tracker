
import { useState } from "react";
import "../styles/QuickAddTransaction.css";

function QuickAddTransaction({ onTransactionsChanged, highlight }) {

    const [transaction, setTransaction] = useState({
        description: "",
        amount: "",
        type: "EXPENSE",
        category: "",
        transactionDate: ""
    });

    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // Handle input changes
    function handleChange(event) {
        const { name, value } = event.target;

        setError("");

        setTransaction(previousTransaction => ({
            ...previousTransaction,
            [name]: value,
            ...(name === "type" && { category: "" })
        }));
    }

    // Handle form submission
    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        // 1. Validate description
        if (!transaction.description.trim()) {
            setError("Description cannot contain only spaces");
            return;
        }

        // 2. Validate amount
        const amount = Number(transaction.amount);

        if (
            transaction.amount.trim() === "" ||
            !Number.isFinite(amount) ||
            amount < 0.01
        ) {
            setError("Amount must be at least ₹0.01");
            return;
        }

        // 3. Validate category
        if (!transaction.category.trim()) {
            setError("Please select a category");
            return;
        }

        // 4. Validate date
        if (!transaction.transactionDate) {
            setError("Please select a transaction date");
            return;
        }

        try {
            setSaving(true);

            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/api/transactions`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ...transaction,
                        description: transaction.description.trim(),
                        category: transaction.category.trim(),
                        amount: amount
                    })
                }
            );

            if (!response.ok) {
                const errorData = await response.json();

                throw new Error(
                    errorData.errors?.join(", ") ||
                    errorData.message ||
                    "Failed to add transaction"
                );
            }

            // Reset form after successful save
            setTransaction({
                description: "",
                amount: "",
                type: "EXPENSE",
                category: "",
                transactionDate: ""
            });

            // Refresh dashboard
            onTransactionsChanged();

        } catch (error) {
            console.error("Error adding transaction:", error);
            setError(error.message);

        } finally {
            setSaving(false);
        }
    }

    // Available categories
    const expenseCategories = [
        "Food",
        "Rent",
        "Transport",
        "Utilities",
        "Entertainment",
        "Shopping",
        "Other"
    ];

    const incomeCategories = [
        "Salary",
        "Business",
        "Investment",
        "Other"
    ];

    const availableCategories =
        transaction.type === "EXPENSE"
            ? expenseCategories
            : incomeCategories;

    return (
        <div
            id="addTransaction"
            className={highlight ? "quick-add-highlight" : ""}
        >
            <div className="quick-add-card">

                <h5 className="quick-add-title">
                    <i className="bi bi-plus-circle"></i>
                    Quick Add Transaction
                </h5>

                <form onSubmit={handleSubmit}>

                    {/* Error message */}
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="row g-3">

                        {/* Description */}
                        <div className="col-md-6">
                            <label>Title/Description</label>

                            <input
                                type="text"
                                name="description"
                                value={transaction.description}
                                onChange={handleChange}
                                placeholder="e.g., Grocery Store, Monthly Salary"
                                required
                            />
                        </div>

                        {/* Amount */}
                        <div className="col-md-6">
                            <label>Amount (₹)</label>

                            <input
                                type="number"
                                name="amount"
                                value={transaction.amount}
                                onChange={handleChange}
                                placeholder="0.00"
                                min="0.01"
                                step="0.01"
                                required
                            />
                        </div>

                        {/* Transaction Type */}
                        <div className="col-md-6">
                            <label>Type</label>

                            <select
                                name="type"
                                value={transaction.type}
                                onChange={handleChange}
                            >
                                <option value="EXPENSE">Expense (-)</option>
                                <option value="INCOME">Income (+)</option>
                            </select>
                        </div>

                        {/* Category */}
                        <div className="col-12 col-md-6">
                            <label htmlFor="category" className="form-label">
                                Category
                            </label>

                            <select
                                id="category"
                                name="category"
                                className="form-select"
                                value={transaction.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Category</option>

                                {availableCategories.map(category => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Date */}
                        <div className="col-md-6">
                            <label>Transaction Date</label>

                            <input
                                type="date"
                                name="transactionDate"
                                value={transaction.transactionDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        className="transaction-submit-btn"
                        disabled={saving}
                    >
                        <i className="bi bi-plus-lg"></i>
                        {saving ? "Saving..." : "Add Transaction"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default QuickAddTransaction;

{/*
    name = "description";
    value = "Grocery Store";
    
    [name]: value
   
    {
    description: "Grocery Store",updated using spread operator
    amount: "",
    type: "EXPENSE",
    category: "",
    transactionDate: ""
    }

*/}