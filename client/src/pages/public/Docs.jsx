export default function Docs() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Documentation</h1>
      <p className="text-gray-500 mb-10">Guides, API references, and tutorials for BoardLink.</p>

      <div className="space-y-4">
        {sections.map((s) => (
          <div key={s.title} className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">{s.title}</h2>
            <p className="text-sm text-gray-500">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const sections = [
  { title: 'Getting Started', desc: 'Create an account, browse boards, and make your first reservation.' },
  { title: 'API Reference', desc: 'Full REST API documentation with request/response examples.' },
  { title: 'Board Guides', desc: 'Hardware-specific setup guides for each board type.' },
  { title: 'Workspace Setup', desc: 'Configure your remote workspace, SSH keys, and toolchain.' },
];
