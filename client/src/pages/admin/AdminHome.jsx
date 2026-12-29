export default function AdminHome() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Admin Overview</h2>
      <div className="grid sm:grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <p className="text-sm text-gray-500 mb-1">{s.label}</p>
            <p className="text-3xl font-bold text-red-600">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const stats = [
  { label: 'Total users', value: '0' },
  { label: 'Registered boards', value: '0' },
  { label: 'Active reservations', value: '0' },
];
