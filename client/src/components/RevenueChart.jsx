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

function RevenueChart({ revenue = 0 }) {
  const data = {
    labels: ["Revenue"],

    datasets: [
      {
        label: "Revenue (₹)",
        data: [revenue],
        backgroundColor: "#22c55e",
      },
    ],
  };

  return (
    <div
      style={{
        width: "450px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h3>Total Revenue</h3>

      <Bar data={data} />
    </div>
  );
}

export default RevenueChart;