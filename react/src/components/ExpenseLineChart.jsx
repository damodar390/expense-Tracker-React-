import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function ExpenseLineChart({ expenses }) {

  const sorted = [...expenses].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const data = {
    labels: sorted.map((expense) => expense.date),

    datasets: [
      {
        label: "Expenses",
        data: sorted.map((expense) => expense.amount),
      },
    ],
  };

  return (
    <div className="card shadow p-3 mt-4">

      <h4 className="text-center">

        Expense Trend

      </h4>

      <Line data={data} />

    </div>
  );
}

export default ExpenseLineChart;