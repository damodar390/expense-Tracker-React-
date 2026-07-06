import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ExpenseForm from "./ExpenseForm";
import ExpenseTable from "./ExpenseTable";
import SummaryCards from "./SummaryCards";
import ExpenseChart from "./ExpenseChart";
import ExpenseBarChart from "./ExpenseBarChart";
import ExpenseLineChart from "./ExpenseLineChart";
import MonthlyExpenseChart from "./MonthlyExpenseChart";
import ExportCSV from "./ExportCSV";

function Dashboard() {

    const navigate = useNavigate();

    const [expenses, setExpenses] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [darkMode, setDarkMode] = useState(
        JSON.parse(localStorage.getItem("darkMode")) || false
    );

    function toggleDarkMode() {
        const mode = !darkMode;
        setDarkMode(mode);
        localStorage.setItem(
            "darkMode",
            JSON.stringify(mode)
        );
    }

    const [editingExpense, setEditingExpense] = useState(null);

    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    useEffect(() => {

        if (!localStorage.getItem("loggedInUser")) {
            navigate("/");
            return;
        }

        if (localStorage.getItem("verified") !== "true") {
            navigate("/verify");
            return;
        }

        const savedExpenses =
            JSON.parse(localStorage.getItem("expenses")) || [];

        setExpenses(savedExpenses);

    }, [navigate]);



    // Add Expense

    function addExpense(expense) {
        const updated = [...expenses, expense];
        setExpenses(updated);
        localStorage.setItem("expenses", JSON.stringify(updated));

        // send expense to remote web app
        fetch(
            "https://script.google.com/macros/s/AKfycbyOFdEdUHdZiM6a6EBVOLPmUVXhu3ojBp3qs3fq_Uo5mNcQtsIAt8gaREcZeA_jC4EEvw/exec",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: expense.expenseName,
                    category: expense.category,
                    amount: expense.amount,
                    date: expense.date,
                }),
            }
        )
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
            })
            .catch((err) => console.error(err));
    }


    // Delete Expense

    function deleteExpense(id) {

        const updated =
            expenses.filter(expense => expense.id !== id);

        setExpenses(updated);

        localStorage.setItem(
            "expenses",
            JSON.stringify(updated)
        );

    }



    // Edit Button

    function editExpense(id) {

        const expense =
            expenses.find(exp => exp.id === id);

        setEditingExpense(expense);

    }



    // Update Expense

    function updateExpense(updatedExpense) {

        const updatedExpenses =
            expenses.map(expense =>

                expense.id === updatedExpense.id

                    ? updatedExpense

                    : expense

            );

        setExpenses(updatedExpenses);

        localStorage.setItem(
            "expenses",
            JSON.stringify(updatedExpenses)
        );

        setEditingExpense(null);

    }



    // Logout

    function logout() {

        localStorage.removeItem("loggedInUser");

        localStorage.removeItem("verified");

        navigate("/");

    }



    // Search

    const filteredExpenses = expenses.filter((expense) => {

        const matchesSearch =
            expense.expenseName
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesCategory =
            filter === "All" ||
            expense.category === filter;

        return matchesSearch && matchesCategory;

    });



    return (

        <div
            className={
                darkMode
                    ? "container-fluid bg-dark text-light min-vh-100 p-4"
                    : "container-fluid bg-light text-dark min-vh-100 p-4"
            }
        >

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>

                    Expense Tracker

                </h2>

            <div className="d-flex align-items-center gap-2">

    <span className="me-3">
        Welcome,
        <strong>{user?.name}</strong>
    </span>

    <button
        className="btn btn-secondary"
        onClick={toggleDarkMode}
    >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
    </button>

    <ExportCSV expenses={expenses} />

    <button
        className="btn btn-danger"
        onClick={logout}
    >
        Logout
    </button>

</div>

            </div>



            <SummaryCards

                expenses={expenses}

            />

<div className="row mt-4">

    <div className="col-lg-6">

        <ExpenseChart expenses={expenses}/>

    </div>

    <div className="col-lg-6">

        <ExpenseBarChart expenses={expenses}/>

    </div>

</div>

<div className="row mt-4">

    <div className="col-lg-4">

        <ExpenseForm
            addExpense={addExpense}
            editingExpense={editingExpense}
            updateExpense={updateExpense}
        />

    </div>

            <div className="col-lg-8">
                <div className="row mb-3">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search Expense"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="col-md-6">
                        <select
                            className="form-select"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="All">All Categories</option>
                            <option value="Food">Food</option>
                            <option value="Travel">Travel</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Bills">Bills</option>
                            <option value="Medical">Medical</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <ExpenseTable
                    expenses={filteredExpenses}
                    deleteExpense={deleteExpense}
                    editExpense={editExpense}
                />
            </div>
        </div>

        </div>
    );
}

export default Dashboard;