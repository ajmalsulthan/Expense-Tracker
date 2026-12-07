import { useState,useEffect} from 'react';
import Navbar from './components/Navbar';
import SummaryCards from "./components/SummaryCards";
import QuickAddTransaction from "./components/QuickAddTransaction";
import ExpenseChart from './components/ExpenseChart';
import TransactionHistory from './components/TransactionHistory';

import './styles/Navbar.css';
import './App.css'

function App() {

           const[darkMode,setDarkMode]=useState(true);

        function handleAddTransaction() {
          console.log("Add Transaction button clicked");
      }
    
      //stores the category data received from the backend.
      const [categoryData, setCategoryData] = useState([]);

  
const [highlightForm, setHighlightForm] = useState(false);

function handleAddTransaction() {
    const form = document.getElementById("addTransaction");

    if (form) {
        form.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        setHighlightForm(true);

        setTimeout(() => {
            setHighlightForm(false);
        }, 1500);
    }
}

const [transactions, setTransactions] = useState([]);

const [summary, setSummary] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
    incomeEntries: 0,
    expenseEntries: 0
});

// Fetch transaction history
const fetchTransactions = async () => {
    try {
        const response = await fetch(
           `${import.meta.env.VITE_API_URL}/api/transactions?page=0&size=100`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch transactions");
        }

        const data = await response.json();
        setTransactions(data.content);

    } catch (error) {
        console.error("Transaction fetch error:", error);
    }
};

// Fetch summary cards
const fetchSummary = async () => {
    try {
        const response = await fetch(
           `${import.meta.env.VITE_API_URL}/api/transactions/statistics/summary`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch summary");
        }

        const data = await response.json();
        setSummary(data);

    } catch (error) {
        console.error("Summary fetch error:", error);
    }
};

// Fetch Expense Breakdown chart data
const fetchCategoryData = async () => {
    try {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/transactions/statistics/categories`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch expense categories");
        }

        const data = await response.json();
        setCategoryData(data);

    } catch (error) {
        console.error("Category fetch error:", error);
    }
};

// Refresh the entire dashboard
const refreshDashboard = () => {
    fetchTransactions();
    fetchSummary();
    fetchCategoryData();
};

// Initial dashboard loading
useEffect(() => {
    refreshDashboard();
}, []);

  
  return (
    <div className={darkMode ? "dark-theme" : "light-theme"}>

      <Navbar
            onAddTransaction={handleAddTransaction}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            
      />

        <main className="container-xl py-4">

            <SummaryCards
             balance={summary.balance}
              income={summary.totalIncome}
              expenses={summary.totalExpense}
              incomeEntries={summary.incomeEntries}
              expenseEntries={summary.expenseEntries}
             
            />

<div className="row g-4 mt-1 align-items-start">

<div className="col-lg-7">

    <QuickAddTransaction  highlight={highlightForm} onTransactionsChanged={refreshDashboard}/>

    <TransactionHistory 
      transactions={transactions}
       onTransactionsChanged={refreshDashboard}
       
    />
</div>

<div className="col-lg-5">
   
    <ExpenseChart categories={categoryData} />

</div>

</div>
          
        </main>
    </div>
  )
}

export default App
