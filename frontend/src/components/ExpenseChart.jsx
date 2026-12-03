
import { Doughnut } from "react-chartjs-2";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
   
} from "chart.js";

import "../styles/ExpenseChart.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ categories=[] }){

    const standardCategories = [
        { name: "Rent", color: "#6366f1" },
        { name: "Food", color: "#f59e0b" },
        { name: "Transport", color: "#0ea5e9" },
        { name: "Utilities", color: "#a855f7" },
        { name: "Entertainment", color: "#ec4899" },
        { name: "Shopping", color: "#14b8a6" }
    ];

    const groupedCategories=standardCategories.map(category =>{

        const matchingItems=categories.filter(
            item =>
                item.category?.trim().toLowerCase() ===
                category.name.toLowerCase()
        );

        const amount = matchingItems.reduce(
            (total,item) =>total +Number(item.amount || 0),
            0
        );


        return {
            name: category.name,
            amount,
            color: category.color
        };

    });

       // Add all custom categories together as Others
       const standardNames = standardCategories.map(
        category => category.name.toLowerCase()
    );

    const otherAmount = categories
        .filter(
            item =>
                !standardNames.includes(
                    item.category?.trim().toLowerCase()
                )
        )
        .reduce(
            (total, item) => total + Number(item.amount || 0),
            0
        );

    groupedCategories.push({
        name: "Others",
        amount: otherAmount,
        color:  "#64748b"
    });

    // Remove categories that have no expenses
    const chartCategories = groupedCategories.filter(
        category => category.amount > 0
    );

    // Calculate total expense amount
    const totalExpenses = chartCategories.reduce(
        (total, category) => total + category.amount,
        0
    );

    // Prepare data for Chart.js
    const data = {
        labels: chartCategories.map(category => category.name),

        datasets: [
            {
                label: "Expenses",
                data: chartCategories.map(category => category.amount),
                backgroundColor: chartCategories.map(
                    category => category.color
                ),
                borderColor: "#22252b",
                borderWidth: 3,
                hoverOffset: 8
            }
        ]
    };

    // Configure chart appearance and behavior
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",

        plugins: {
            legend: {
                display: false
            },

            tooltip: {
                callbacks: {
                    label: function (context) {
                        return " ₹" + context.parsed.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        });
                    }
                }
            }
        }
    };

    return(

        <div className="expense-chart-card">

            <div className="expense-chart-header">

                <div>

                    <h5>Expense Breakdown</h5>
                    <p>Distribution of your total spending</p>

                </div>

                <span className="category-badge">
                     By Category
                </span>

            </div>

            {totalExpenses > 0 ? (
               
               <>
                <div className="chart-container">
                        <Doughnut
                            data={data}
                            options={options}
                        />
                    </div>
                      {/* Category details */}
                      <div className="expense-category-list">

{chartCategories.map(category => {

    const percentage =
        (category.amount / totalExpenses) * 100;

    return (
        <div
            className="expense-category-item"
            key={category.name}
        >
            <div className="category-name">
                <span
                    className="category-color"
                    style={{
                        backgroundColor: category.color
                    }}
                ></span>

                <span>{category.name}</span>
            </div>

            <span className="category-percentage">
                {percentage.toFixed(1)}%
            </span>

            <strong className="category-amount">
                ₹{category.amount.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })}
            </strong>
        </div>
        );
    })}

    </div>
    </>
    ) : (
        
            <p className="no-expense-data">
            No expense data available yet.
            </p>

        )}
       

            
            

        </div>
    )
}
export default ExpenseChart;