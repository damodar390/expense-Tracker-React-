import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function MonthlyExpenseChart({ expenses }) {

  const monthly = {};

  expenses.forEach((expense) => {

    const month = new Date(expense.date)
      .toLocaleString("default", {
        month: "short",
      });

    monthly[month] =
      (monthly[month] || 0) + expense.amount;
  });

  const data = {
    labels: Object.keys(monthly),

    datasets: [
      {
        label: "Monthly Expenses",
        data: Object.values(monthly),
      },
    ],
  };

  return (

    <div className="card shadow p-3 mt-4">

      <h4 className="text-center">

        Monthly Expense Report

      </h4>

      <Bar data={data} />

    </div>

  );
}

export default MonthlyExpenseChart;