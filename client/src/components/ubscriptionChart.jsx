import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function SubscriptionChart({ active }) {
  // Total is used only for demo visualization
  const total = active > 0 ? active + 5 : 5;

  const data = {
    labels: ["Active", "Remaining"],

    datasets: [
      {
        data: [active, total - active],

        backgroundColor: [
          "#22c55e",
          "#ef4444",
        ],

        borderWidth: 1,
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
        boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ textAlign: "center" }}>
        Active Subscriptions
      </h3>

      <Pie data={data} />
    </div>
  );
}

export default SubscriptionChart;