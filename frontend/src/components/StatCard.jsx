
function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="stat-card">
      <div className="stat-card-info">
        <p>{title}</p>
        <h3>{value}</h3>
        <span>{description}</span>
      </div>

      <div
        className="stat-card-icon"
        style={{
          backgroundColor: `${color}15`,
          color: color,
        }}
      >
        <Icon size={26} />
      </div>
    </div>
  );
}

export default StatCard;
