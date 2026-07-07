import "../styles/card.css";

function StatCard({ title, value, color }) {
  return (
    <div
      className="stat-card"
      style={{
        borderLeft: `6px solid ${color}`,
      }}
    >
      <h4>{title}</h4>

      <h2>{value}</h2>
    </div>
  );
}

export default StatCard;