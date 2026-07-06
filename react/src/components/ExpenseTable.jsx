function ExpenseTable({

    expenses,
    deleteExpense,
    editExpense

}) {

    if (expenses.length === 0) {

        return (

            <div className="card shadow">

                <div className="card-body text-center">

                    <h5 className="text-muted">

                        No Expenses Found

                    </h5>

                    <p>

                        Add your first expense using the form.

                    </p>

                </div>

            </div>

        );

    }

    return (

        <div className="card shadow">

            <div className="table-responsive">

                <table className="table table-hover table-bordered mb-0">

                    <thead className="table-dark">

                        <tr>

                            <th>#</th>

                            <th>Expense</th>

                            <th>Category</th>

                            <th>Amount</th>

                            <th>Date</th>

                            <th width="170">

                                Action

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            expenses.map((expense, index) => (

                                <tr key={expense.id}>

                                    <td>

                                        {index + 1}

                                    </td>

                                    <td>

                                        {expense.expenseName}

                                    </td>

                                    <td>

                                        <span className="badge bg-info">

                                            {expense.category}

                                        </span>

                                    </td>

                                    <td>

                                        ₹ {expense.amount}

                                    </td>

                                    <td>

                                        {expense.date}

                                    </td>

                                    <td>

                                        <button

                                            className="btn btn-warning btn-sm me-2"

                                            onClick={() =>

                                                editExpense(expense.id)

                                            }

                                        >

                                            Edit

                                        </button>

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() => {

                                                if (

                                                    window.confirm(

                                                        "Delete this expense?"

                                                    )

                                                ) {

                                                    deleteExpense(expense.id);

                                                }

                                            }}

                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default ExpenseTable;