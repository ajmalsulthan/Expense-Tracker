# Expense Tracker

A full-stack web application to manage personal income and expenses.

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- MySQL

### Frontend
- React
- Vite
- JavaScript
- CSS

## Features

- Add, edit, and delete transactions
- Track income and expenses
- View total income, expenses, and balance
- View expense breakdown by category
- Search and filter transaction history

## Screenshots

### Dashboard Overview

![Expense Tracker Dashboard](screenshots/dashboard.png)

### Expense Breakdown

![Expense Breakdown Chart](screenshots/expense-breakdown.png)

### Transaction History

![Transaction History](screenshots/transaction-history.png)

## Getting Started

### Prerequisites

Make sure you have installed:

- Java JDK
- Maven
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ajmalsulthan/Expense-Tracker.git
cd Expense-Tracker

## Getting Started

### Prerequisites

Make sure you have installed:

- Java JDK
- Maven
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ajmalsulthan/Expense-Tracker.git
cd Expense-Tracker

# Expense Tracker

A full-stack web application built to manage personal income and expenses. It allows users to track transactions, monitor their financial balance, and view expense breakdowns by category.

## Features

- Add new income and expense transactions
- Edit existing transactions
- Delete transactions
- View total income, total expenses, and current balance
- View expense breakdown by category
- Search and filter transaction history
- Paginated transaction history
- Input validation and error handling

## Technologies Used

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Frontend
- React
- JavaScript
- Vite
- HTML
- CSS
- Chart.js

## Project Structure

```text
Expense-Tracker/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to download and run the project on your local machine.

### Prerequisites

Make sure you have installed:

- Java JDK
- Maven (optional when using the Maven Wrapper)
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ajmalsulthan/Expense-Tracker.git
cd Expense-Tracker
```

### 2. Backend Setup

**Step 1: Create the database**

Open MySQL and execute:

```sql
CREATE DATABASE expense_tracker;
```

**Step 2: Navigate to the backend folder**

```bash
cd backend
```

**Step 3: Configure database connection**

Copy the example configuration file:

`src/main/resources/application-example.properties`

Create a copy named:

`src/main/resources/application.properties`

Update the MySQL username and password in the new file.

**Step 4: Run the Spring Boot application**

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

On macOS/Linux:

```bash
./mvnw spring-boot:run
```

The backend runs at:

`http://localhost:8080`

### 3. Frontend Setup

**Step 1: Open a new terminal**

Navigate to the frontend folder from the project root:

```bash
cd frontend
```

**Step 2: Install dependencies**

```bash
npm install
```

**Step 3: Start the React development server**

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Overview

Base URL:

`http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Retrieve transactions |
| GET | `/api/transactions/{id}` | Retrieve a transaction by ID |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/{id}` | Fully update a transaction |
| PATCH | `/api/transactions/{id}` | Partially update a transaction |
| DELETE | `/api/transactions/{id}` | Delete a transaction |
| GET | `/statistics/summary` | Retrieve financial summary |
| GET | `/statistics/categories` | Retrieve category-wise summary |

## Database Configuration

The application uses MySQL as its database.

Create a database named `expense_tracker` before starting the backend.

**Important:** Never commit your actual `application.properties` file or database credentials to GitHub. Use `application-example.properties` as the configuration template.

## Future Improvements

- Add user authentication
- Add monthly financial reports
- Improve dashboard analytics

## Author

**Ajmal Sulthan**

GitHub: [@ajmalsulthan](https://github.com/ajmalsulthan)