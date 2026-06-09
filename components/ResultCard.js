export default function ResultCard({ title, score, total, percentage, color = 'primary' }) {
  const colorMap = {
    primary: { bg: 'bg-primary-light', text: 'text-primary', bar: 'bg-primary' },
    success: { bg: 'bg-green-50', text: 'text-success', bar: 'bg-success' },
    warning: { bg: 'bg-amber-50', text: 'text-amber-600', bar: 'bg-warning' },
  };

  const colors = colorMap[color] || colorMap.primary;

  return (
    <div className="bg-white rounded-xl border border-border p-5">
      <p className="text-sm text-text-secondary mb-1">{title}</p>
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-2xl font-bold ${colors.text}`}>{score}</span>
        {total && <span className="text-sm text-text-secondary">/ {total}</span>}
      </div>
      {percentage !== undefined && (
        <div className="space-y-1.5">
          <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all ${colors.bar}`} style={{ width: `${percentage}%` }} />
          </div>
          <p className={`text-xs font-medium ${colors.text}`}>{percentage}%</p>
        </div>
      )}
    </div>
  );
}
