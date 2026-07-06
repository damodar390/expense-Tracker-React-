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

function ExpenseBarChart({ expenses }) {
  const categoryTotals = {};

  expenses.forEach((expense) => {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] || 0) +
      expense.amount;
  });

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: "Expense Amount",
        data: Object.values(categoryTotals),
      },
    ],
  };

  return (
    <div className="card shadow p-3 mt-4">
      <h4 className="text-center">Category Wise Expenses</h4>

      <Bar data={data} />
    </div>
  );
}

export default ExpenseBarChart;