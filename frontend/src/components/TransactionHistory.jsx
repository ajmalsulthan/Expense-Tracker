
import { useEffect, useState, useRef } from "react";
import "../styles/TransactionHistory.css";

const API_URL = "http://localhost:8080/api/transactions";
const PAGE_SIZE = 6;

function TransactionHistory({onTransactionsChanged ,transactions =[]}) {


    const [error, setError] = useState("");

    // Search and filter states
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedType, setSelectedType] = useState("ALL");
    const [selectedCategory, setSelectedCategory] = useState("ALL");

    // Pagination
    const [currentPage, setCurrentPage] = useState(0);

    // Edit state
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [saving, setSaving] = useState(false);

    // Reload data after editing or deleting
    const [reloadKey, setReloadKey] = useState(0);

    const editFormRef=useRef(null);


    // Build category options from the actual transactions
    const categories = [
        ...new Set(
            transactions
                .map(transaction => transaction.category)
                .filter(Boolean)
        )
    ].sort((a, b) => a.localeCompare(b));

    // Apply search and filters
    const filteredTransactions = [...transactions]
    .filter(transaction => {
        const matchesSearch = transaction.description
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesType =
            selectedType === "ALL" ||
            transaction.type === selectedType;

        const matchesCategory =
            selectedCategory === "ALL" ||
            transaction.category === selectedCategory;

        return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) =>
        b.transactionDate.localeCompare(a.transactionDate)
    );

    // Calculate pagination
    const totalPages = Math.ceil(
        filteredTransactions.length / PAGE_SIZE
    );

    const startIndex = currentPage * PAGE_SIZE;

    const displayedTransactions = filteredTransactions.slice(
        startIndex,
        startIndex + PAGE_SIZE
    );

    // Return to a valid page if filtering reduces the results
    useEffect(() => {
        if (currentPage > 0 && currentPage >= totalPages) {
            setCurrentPage(Math.max(0, totalPages - 1));
        }
    }, [currentPage, totalPages]);

    // Reset pagination when filters change
    function resetPage() {
        setCurrentPage(0);
    }

    // Open edit form
    function handleEdit(transaction) {
        setEditingTransaction({
            ...transaction
        });
        setTimeout(() => {
            editFormRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 100);
    }

    // Update edit form
    function handleEditChange(event) {
        const { name, value } = event.target;

        setEditingTransaction(previous => ({
            ...previous,
            [name]: value
        }));
    }

    // Save edited transaction
   
async function handleUpdate(event) {
    event.preventDefault();

    if (!editingTransaction) return;

    try {
        setSaving(true);
        setError("");

        const response = await fetch(
            `${API_URL}/${editingTransaction.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: Number(editingTransaction.amount),
                    type: editingTransaction.type,
                    category: editingTransaction.category,
                    description: editingTransaction.description,
                    transactionDate: editingTransaction.transactionDate
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update transaction");
        }

        // Close edit form
        setEditingTransaction(null);

        // Refresh transaction history
        setReloadKey(previous => previous + 1);
        onTransactionsChanged();

    } catch (err) {
        setError(err.message);
    } finally {
        setSaving(false);
    }
}


    // Delete transaction
    async function handleDelete(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmed) return;

        try {
            setError("");

            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Failed to delete transaction");
            }

            setReloadKey(previous => previous + 1);
            onTransactionsChanged();

        } catch (err) {
            setError(err.message);
        }
    }

    // Format date as Nov 22, 2026
    function formatDate(date) {
        if (!date) return "-";

        const [year, month, day] = date.split("-");
        const dateObject = new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        );

        return dateObject.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    }

    // Format amount as Indian currency
    function formatAmount(amount) {
        return Number(amount).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    const handleSubmit= async (e) =>{
        e.preventDefault();

        try{
            if(editId){
                await axios.put(
                    `http://localhost:8080/api/transactions/${editId}`,
                    formData
                );
            }else{
                await axios.post(
                    "http://localhost:8080/api/transactions",
                    formData
                );
            }
            setFormData({
                description: "",
                amount: "",
                type: "EXPENSE",
                category: "",
                transactionDate: ""
            });

            setEditId(null); 

        }catch(error){
            console.error("Transaction operation failed:", error);
        }
    };

    const handleCancel = () => {
        console.log("Before cancel:", editingTransaction);
    
        setEditingTransaction(null);
    };


    return (
        <div className="transaction-history-card">

            {/* Header */}
            <div className="transaction-history-header">
                <h5>Transaction History</h5>

                <span>
                    Showing {filteredTransactions.length} of {transactions.length}
                </span>
            </div>

            {/* Search and filters */}
            <div className="transaction-filters">

                <div className="transaction-search">
                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Search title..."
                        value={searchTerm}
                        onChange={event => {
                            setSearchTerm(event.target.value);
                            resetPage();
                        }}
                    />
                </div>

                <select
                    className="form-select"
                    value={selectedType}
                    onChange={event => {
                        setSelectedType(event.target.value);
                        resetPage();
                    }}
                >
                    <option value="ALL">All Types</option>
                    <option value="INCOME">Income</option>
                    <option value="EXPENSE">Expense</option>
                </select>

                <select
                    className="form-select"
                    value={selectedCategory}
                    onChange={event => {
                        setSelectedCategory(event.target.value);
                        resetPage();
                    }}
                >
                    <option value="ALL">All Categories</option>

                    {categories.map(category => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

            </div>

            {error && (
                <p className="transaction-error">{error}</p>
            )}

            {/* Edit form */}
            {editingTransaction && (
                <form
                ref={editFormRef}
                    className="edit-transaction-form"
                    onSubmit={handleUpdate}
                >
                    <h6>Edit Transaction</h6>

                    <div className="row g-3">

                        <div className="col-md-6">
                            <label>Description</label>
                            <input
                                className="form-control"
                                name="description"
                                value={editingTransaction.description}
                                onChange={handleEditChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label>Amount</label>
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                className="form-control"
                                name="amount"
                                value={editingTransaction.amount}
                                onChange={handleEditChange}
                                required
                            />
                        </div>

                        <div className="col-md-4">
                            <label>Type</label>
                            <select
                                className="form-select"
                                name="type"
                                value={editingTransaction.type}
                                onChange={handleEditChange}
                            >
                                <option value="EXPENSE">Expense</option>
                                <option value="INCOME">Income</option>
                            </select>
                        </div>

                        <div className="col-md-4">
                            <label>Category</label>
                            <input
                                className="form-control"
                                name="category"
                                value={editingTransaction.category}
                                onChange={handleEditChange}
                                required
                            />
                        </div>

                        <div className="col-md-4">
                            <label>Date</label>
                            <input
                                type="date"
                                className="form-control"
                                name="transactionDate"
                                value={editingTransaction.transactionDate}
                                onChange={handleEditChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="edit-form-actions">
                        <button
                            type="submit"
                            className="btn btn-primary btn-sm"
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={(handleCancel)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

                        {/* Transaction list */}

            {displayedTransactions.length === 0 ? (
                <p className="transaction-message">
                    No transactions found.
                </p>
            ) : (
                <div className="transaction-list">

                    <div className="transaction-list-heading">
                        <span>Date</span>
                        <span>Title & Category</span>
                        <span>Amount</span>
                        <span>Actions</span>
                    </div>

                    {displayedTransactions.map(transaction => (
                        <div
                            className="transaction-list-row"
                            key={transaction.id}
                        >

                            <div className="transaction-date">
                                {formatDate(transaction.transactionDate)}
                            </div>

                            <div className="transaction-title-category">
                                <strong>{transaction.description}</strong>

                                <span className="category-badge">
                                    <span className="category-dot"></span>
                                    {transaction.category}
                                </span>
                            </div>

                            <div
                                className={
                                    transaction.type === "INCOME"
                                        ? "transaction-amount income-amount"
                                        : "transaction-amount expense-amount"
                                }
                            >
                                {transaction.type === "INCOME" ? "+" : "-"}
                                ₹{formatAmount(transaction.amount)}
                            </div>

                            <div className="transaction-actions">

                                <button
                                    type="button"
                                    className="icon-action edit-action"
                                    title="Edit transaction"
                                    onClick={() => handleEdit(transaction)}
                                >
                                    <i className="bi bi-pencil-square"></i>
                                </button>

                                <button
                                    type="button"
                                    className="icon-action delete-action"
                                    title="Delete transaction"
                                    onClick={() => handleDelete(transaction.id)}
                                >
                                    <i className="bi bi-trash3"></i>
                                </button>

                            </div>

                        </div>
                    ))}

                </div>
            )}

            {/* Pagination */}
            {filteredTransactions.length > 0 && (
                <div className="transaction-pagination">

                    <span>
                        Page {currentPage + 1} of {totalPages}
                    </span>

                    <div>
                        <button
                            type="button"
                            className="pagination-button"
                            disabled={currentPage === 0}
                            onClick={() => setCurrentPage(previous => previous - 1)}
                        >
                            <i className="bi bi-chevron-left"></i>
                        </button>

                        <button
                            type="button"
                            className="pagination-button"
                            disabled={currentPage >= totalPages - 1}
                            onClick={() => setCurrentPage(previous => previous + 1)}
                        >
                            <i className="bi bi-chevron-right"></i>
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
}

export default TransactionHistory;
