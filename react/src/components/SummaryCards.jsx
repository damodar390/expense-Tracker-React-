function SummaryCards({ expenses }) {

    const totalAmount = expenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    const highestExpense =
        expenses.length > 0
            ? Math.max(...expenses.map(expense => expense.amount))
            : 0;

    const lowestExpense =
        expenses.length > 0
            ? Math.min(...expenses.map(expense => expense.amount))
            : 0;

    const averageExpense =
        expenses.length > 0
            ? (totalAmount / expenses.length).toFixed(2)
            : 0;

    return (

        <div className="row mb-4">

            <div className="col-lg-3 col-md-6 mb-3">

                <div className="card bg-primary text-white shadow">

                    <div className="card-body text-center">

                        <h6>Total Expenses</h6>

                        <h2>{expenses.length}</h2>

                    </div>

                </div>

            </div>

            <div className="col-lg-3 col-md-6 mb-3">

                <div className="card bg-success text-white shadow">

                    <div className="card-body text-center">

                        <h6>Total Amount</h6>

                        <h2>₹ {totalAmount}</h2>

                    </div>

                </div>

            </div>

            <div className="col-lg-3 col-md-6 mb-3">

                <div className="card bg-warning text-dark shadow">

                    <div className="card-body text-center">

                        <h6>Highest Expense</h6>

                        <h2>₹ {highestExpense}</h2>

                    </div>

                </div>

            </div>

            <div className="col-lg-3 col-md-6 mb-3">

                <div className="card bg-danger text-white shadow">

                    <div className="card-body text-center">

                        <h6>Lowest Expense</h6>

                        <h2>₹ {lowestExpense}</h2>

                    </div>

                </div>

            </div>

            <div className="col-12">

                <div className="card shadow">

                    <div className="card-body text-center">

                        <h5>Average Expense</h5>

                        <h3 className="text-primary">

                            ₹ {averageExpense}

                        </h3>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default SummaryCards;