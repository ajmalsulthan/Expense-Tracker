import "../styles/Navbar.css";

function Navbar({ onAddTransaction, darkMode, setDarkMode }) {

    return (

        <nav className="top-navbar">

            <div className="container-xl navbar-container">

                {/* Logo and application name */}

                <div className="navbar-brand-section">

                    <div className="brand-icon-wrap">
                        <i className="bi bi-wallet2"></i>               
                    </div>

                    <div className="brand-details">
                        <h4>ExpenseTracker</h4>
                        <p>Personal Finance Overview</p>
                    </div>

                </div>

                {/* Navbar buttons */}
                <div className="navbar-actions">

                    <button
                        className="btn-primary-accent"
                        onClick={onAddTransaction} //Handles the Add Transaction button
                    >
                        <i className="bi bi-plus-lg"></i>
                        <span>Add Transaction</span>
                    </button>

                    <button
                        className="btn-theme-toggle"
                        onClick={() => setDarkMode(!darkMode)} //Changes the theme state
                        aria-label="Toggle theme" //Tells us whether dark mode is active
                    >
                        <i className={`bi ${darkMode ? "bi-sun-fill" : "bi-moon-stars-fill"}`}></i>
                    </button>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;
