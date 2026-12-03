
import "../styles/SummaryCards.css";


import "../styles/SummaryCards.css";

function SummaryCards({ balance, income, expenses, incomeEntries, expenseEntries}) {




    return (
        <div className="row g-3">

            {/* Current Balance */}
            <div className="col-md-4">
                <div className="summary-card balance-card">

                    <div className="summary-content">
                        <p className="summary-label">CURRENT BALANCE</p>

                        <h3 className="balance-amount">
                            ₹{balance.toLocaleString("en-IN")}
                        </h3>

                        <p className="summary-description">
                            Net available funds
                        </p>
                    </div>

                    <div className="summary-icon balance-icon">
                        <i className="bi bi-bank"></i>
                    </div>

                </div>
            </div>

            {/* Total Income */}
            <div className="col-md-4">
                <div className="summary-card income-card">

                    <div className="summary-content">
                        <p className="summary-label">TOTAL INCOME</p>

                        <h3 className="income-amount">
                            ₹{income.toLocaleString("en-IN")}
                        </h3>

                        <p className="summary-description">
                           {incomeEntries} income entries
                        </p>
                    </div>

                    <div className="summary-icon income-icon">
                        <i className="bi bi-arrow-down-left-circle"></i>
                    </div>

                </div>
            </div>

            {/* Total Expenses */}
            <div className="col-md-4">
                <div className="summary-card expense-card">

                    <div className="summary-content">
                        <p className="summary-label">TOTAL EXPENSES</p>

                        <h3 className="expense-amount">
                            ₹{expenses.toLocaleString("en-IN")}
                        </h3>

                        <p className="summary-description">
                            {expenseEntries} expense entries
                        </p>
                    </div>

                    <div className="summary-icon expense-icon">
                        <i className="bi bi-arrow-up-right-circle"></i>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default SummaryCards;
