import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { EyeIcon, EyeOffIcon, ShieldIcon, CheckIcon } from '../../components/ui/Icons';

/* ── Password strength helper ─────────────────────── */
function getStrength(password) {
  if (!password) return { score: 0, label: '', color: '' };
  let score = 0;
  if (password.length >= 8)                           score++;
  if (/[A-Z]/.test(password))                        score++;
  if (/[0-9]/.test(password))                        score++;
  if (/[^A-Za-z0-9]/.test(password))                 score++;
  const map = [
    { score: 0, label: '',        color: 'bg-surface-200' },
    { score: 1, label: 'Weak',    color: 'bg-red-500'    },
    { score: 2, label: 'Fair',    color: 'bg-amber-400'  },
    { score: 3, label: 'Good',    color: 'bg-primary-500'},
    { score: 4, label: 'Strong',  color: 'bg-green-500'  },
  ];
  return map[score];
}

const perks = [
  'Free tier — no credit card required',
  'No local toolchain installation needed',
  'Instant access to 50+ physical boards',
];

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const { register } = useAuth();
  const navigate     = useNavigate();

  const strength = getStrength(form.password);

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* ── LEFT PANEL ─────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy-700 flex-col justify-between p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h-2V4zm0 14v2h-2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z" />
            </svg>
          </div>
          <div>
            <div className="text-white font-bold text-base">BoardLink</div>
            <div className="text-white/40 text-[10px] leading-none">My Chip Server</div>
          </div>
        </div>

        {/* Status */}
        <div className="relative flex items-center gap-2 mt-4">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
          <span className="text-xs text-emerald-400 font-medium">US-West &amp; EU-Central Clusters Online</span>
        </div>

        {/* Copy */}
        <div className="relative flex-1 flex flex-col justify-center py-12">
          <h2 className="text-4xl font-bold text-white leading-tight mb-5">
            Start building on real microcontrollers today.
          </h2>
          <p className="text-white/60 text-base leading-relaxed max-w-sm mb-10">
            Your free account gives you instant access to ESP32, STM32, Arduino, and Raspberry Pi boards
            without any hardware to buy or software to install.
          </p>
          <ul className="space-y-3">
            {perks.map(p => (
              <li key={p} className="flex items-center gap-3 text-sm text-white/70">
                <span className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center shrink-0">
                  <CheckIcon className="w-3 h-3 text-green-400" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="relative flex items-center justify-between text-xs text-white/30 pt-4 border-t border-white/10">
          <span className="flex items-center gap-1">
            <ShieldIcon className="w-3.5 h-3.5" />
            JWT · TLS 1.3 Hardware Tunnel
          </span>
          <span>v2.4.0</span>
        </div>
      </div>

      {/* ── RIGHT PANEL ────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white overflow-y-auto">
        <div className="w-full max-w-sm">

          {/* Tab switcher */}
          <div className="flex border border-surface-200 rounded-xl p-1 mb-8">
            <Link
              to="/login"
              className="flex-1 text-center py-2 rounded-lg text-surface-500 text-sm font-medium hover:text-surface-700 transition-colors"
            >
              Sign In
            </Link>
            <span className="flex-1 text-center py-2 rounded-lg bg-navy-700 text-white text-sm font-semibold">
              Create Account
            </span>
          </div>

          <h1 className="text-2xl font-bold text-surface-900 mb-1">Create your account</h1>
          <p className="text-surface-500 text-sm mb-7">
            Free tier included. No credit card required.
          </p>

          {/* Error banner */}
          {error && (
            <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <span className="shrink-0 mt-0.5">⚠</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full name */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">
                Full name <span className="text-primary-600">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Alex Johnson"
                className="input-field"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">
                Email address <span className="text-primary-600">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="alex@example.com"
                className="input-field"
              />
            </div>

            {/* Password + strength bar */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">
                Password <span className="text-primary-600">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  placeholder="Min. 8 characters"
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                </button>
              </div>
              {/* Strength bar */}
              {form.password && (
                <div className="space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map(i => (
                      <div
                        key={i}
                        className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                          i <= strength.score ? strength.color : 'bg-surface-200'
                        }`}
                      />
                    ))}
                  </div>
                  {strength.label && (
                    <p className={`text-xs font-medium ${
                      strength.score === 1 ? 'text-red-500' :
                      strength.score === 2 ? 'text-amber-500' :
                      strength.score === 3 ? 'text-primary-600' :
                      'text-green-600'
                    }`}>
                      {strength.label} password
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">
                Confirm password <span className="text-primary-600">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  name="confirm"
                  value={form.confirm}
                  onChange={handleChange}
                  required
                  placeholder="Re-enter password"
                  className={`input-field pr-10 ${
                    form.confirm && form.confirm !== form.password ? 'input-field-error' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 transition-colors"
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                </button>
              </div>
              {form.confirm && form.confirm !== form.password && (
                <p className="text-xs text-red-500">Passwords do not match</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 mt-2 text-sm"
            >
              {loading ? (
                <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              ) : null}
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          {/* Perk bullets */}
          <div className="mt-6 space-y-2">
            {perks.map(p => (
              <div key={p} className="flex items-center gap-2 text-xs text-surface-500">
                <CheckIcon className="w-3.5 h-3.5 text-green-500 shrink-0" />
                {p}
              </div>
            ))}
          </div>

          {/* Terms */}
          <p className="text-xs text-surface-400 text-center mt-5 leading-relaxed">
            By creating an account you agree to the{' '}
            <Link to="/" className="text-primary-600 hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link to="/" className="text-primary-600 hover:underline">Privacy Policy</Link>.
          </p>

          <div className="mt-5 text-center text-sm text-surface-500">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700 transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
