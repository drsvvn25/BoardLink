export default function DashboardHome() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <p className="text-sm text-gray-500 mb-1">{s.label}</p>
            <p className="text-3xl font-bold text-primary-600">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-3">Recent activity</h3>
        <p className="text-sm text-gray-400">No recent activity yet.</p>
      </div>
    </div>
  );
}

const stats = [
  { label: 'Active reservations', value: '0' },
  { label: 'Boards used this month', value: '0' },
  { label: 'Hours logged', value: '0' },
];
