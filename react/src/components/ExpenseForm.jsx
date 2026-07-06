import { useEffect, useState } from "react";

function ExpenseForm({

    addExpense,
    editingExpense,
    updateExpense

}) {

    const [expenseName, setExpenseName] = useState("");
    const [category, setCategory] = useState("Food");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");

    useEffect(() => {

        if (editingExpense) {

            setExpenseName(editingExpense.expenseName);
            setCategory(editingExpense.category);
            setAmount(editingExpense.amount);
            setDate(editingExpense.date);

        }

    }, [editingExpense]);

    function handleSubmit(e) {

        e.preventDefault();

        if (
            expenseName.trim() === "" ||
            amount === "" ||
            date === ""
        ) {

            toast.warning("Please fill all fields.");

            return;

        }

        const expense = {

            id: editingExpense
                ? editingExpense.id
                : Date.now(),

            expenseName,

            category,

            amount: Number(amount),

            date

        };

        if (editingExpense) {

            updateExpense(expense);

        } else {

            addExpense(expense);

        }

        setExpenseName("");
        setCategory("Food");
        setAmount("");
        setDate("");

        // Send data to Google Sheet

        fetch("https://script.google.com/macros/s/AKfycbyOFdEdUHdZiM6a6EBVOLPmUVXhu3ojBp3qs3fq_Uo5mNcQtsIAt8gaREcZeA_jC4EEvw/exec", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: expense.expenseName,
                category: expense.category,
                amount: expense.amount,
                date: expense.date
            })
        })
            .then((res) => res.json())
            .then((data) => {
                console.log("Saved:", data);
            })
            .catch((err) => {
                console.error(err);
            });

    }

    return (

        <div className="card shadow p-3">

            <h4 className="mb-3">

                {
                    editingExpense
                        ? "Update Expense"
                        : "Add Expense"
                }

            </h4>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">

                    <label className="form-label">

                        Expense Name

                    </label>

                    <input

                        className="form-control"

                        value={expenseName}

                        onChange={(e)=>

                            setExpenseName(e.target.value)

                        }

                        required

                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">

                        Category

                    </label>

                    <select

                        className="form-select"

                        value={category}

                        onChange={(e)=>

                            setCategory(e.target.value)

                        }

                    >

                        <option>Food</option>
                        <option>Travel</option>
                        <option>Shopping</option>
                        <option>Bills</option>
                        <option>Medical</option>
                        <option>Entertainment</option>
                        <option>Other</option>

                    </select>

                </div>

                <div className="mb-3">

                    <label className="form-label">

                        Amount

                    </label>

                    <input

                        type="number"

                        className="form-control"

                        value={amount}

                        onChange={(e)=>

                            setAmount(e.target.value)

                        }

                        required

                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">

                        Date

                    </label>

                    <input

                        type="date"

                        className="form-control"

                        value={date}

                        onChange={(e)=>

                            setDate(e.target.value)

                        }

                        required

                    />

                </div>

                <button

                    className={
                        editingExpense
                            ? "btn btn-warning w-100"
                            : "btn btn-success w-100"
                    }

                >

                    {

                        editingExpense

                            ? "Update Expense"

                            : "Add Expense"

                    }

                </button>

            </form>

        </div>

    );

}

export default ExpenseForm;