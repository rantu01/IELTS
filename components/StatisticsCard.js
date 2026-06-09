export default function StatisticsCard({ label, value, icon, trend }) {
  return (
    <div className="bg-white rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text-secondary">{label}</span>
        {icon && <span className="text-primary">{icon}</span>}
      </div>
      <p className="text-2xl font-bold text-text">{value}</p>
      {trend !== undefined && (
        <p className={`text-xs mt-1 ${trend >= 0 ? 'text-success' : 'text-error'}`}>
          {trend >= 0 ? '+' : ''}{trend}% from last month
        </p>
      )}
    </div>
  );
}
