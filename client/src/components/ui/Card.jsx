export default function Card({ children, className = '', variant = 'default' }) {
  const base = {
    default: 'card',
    hover:   'card-hover',
    navy:    'card-navy',
    flat:    'bg-white rounded-2xl border border-surface-200 p-6',
  };
  return (
    <div className={`${base[variant] ?? base.default} ${className}`}>
      {children}
    </div>
  );
}
