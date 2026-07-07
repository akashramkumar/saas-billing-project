import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function InvoiceChart({
  paid = 0,
  pending = 0,
}) {
  const data = {
    labels: ["Paid", "Pending"],

    datasets: [
      {
        data: [paid, pending],

        backgroundColor: [
          "#22c55e",
          "#ef4444",
        ],
      },
    ],
  };

  return (
    <div
      style={{
        width: "350px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h3>Invoice Status</h3>

      <Doughnut data={data} />
    </div>
  );
}

export default InvoiceChart;