function StatCard({ title, count }) {
  return (
    <div className="stat-card">
      <h4>{count}</h4>
      <p>{title}</p>
    </div>
  );
}

export default StatCard;