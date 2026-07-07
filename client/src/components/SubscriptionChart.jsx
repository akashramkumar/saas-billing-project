import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function SubscriptionChart({ active = 0 }) {
  const data = [
    {
      name: "Active",
      value: active,
    },
    {
      name: "Remaining",
      value: 100 - active > 0 ? 100 - active : 0,
    },
  ];

  const COLORS = ["#22c55e", "#e5e7eb"];

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Subscriptions</h3>

      <PieChart width={300} height={250}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default SubscriptionChart;