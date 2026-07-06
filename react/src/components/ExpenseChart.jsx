import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function ExpenseChart({ expenses }) {

    const categories = {};

    expenses.forEach(expense => {

        categories[expense.category] =
            (categories[expense.category] || 0)
            + expense.amount;

    });

    const data = {

        labels: Object.keys(categories),

        datasets: [

            {

                data: Object.values(categories),

                backgroundColor: [

                    "#0d6efd",
                    "#198754",
                    "#ffc107",
                    "#dc3545",
                    "#6f42c1",
                    "#20c997"

                ]

            }

        ]

    };

    return (

        <div className="card shadow p-3">

            <h4 className="text-center">

                Expense Distribution

            </h4>

            <Pie data={data} />

        </div>

    );

}

export default ExpenseChart;