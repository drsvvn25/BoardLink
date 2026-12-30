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
    <div className="min-h-screen bg-surface-50 flex flex-col items-center justify-center px-4 py-12 animate-fade-in">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-7">
          <div className="w-9 h-9 rounded-lg bg-navy-700 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h-2V4zm0 14v2h-2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z" />
            </svg>
          </div>
          <div>
            <div className="text-surface-900 font-semibold text-base leading-none">BoardLink</div>
            <div className="text-surface-400 text-[10px] leading-none mt-1">My Chip Server</div>
          </div>
        </div>

        {/* Card */}
        <div className="card p-6 sm:p-8">

          {/* Tab switcher */}
          <div className="flex gap-1 border border-surface-200 rounded-lg p-1 mb-7 bg-surface-50">
            <Link
              to="/login"
              className="flex-1 text-center py-1.5 rounded-md text-surface-500 text-sm font-medium hover:text-surface-700 transition-colors"
            >
              Sign In
            </Link>
            <span className="flex-1 text-center py-1.5 rounded-md bg-white border border-surface-200 shadow-xs text-surface-900 text-sm font-semibold">
              Create Account
            </span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-surface-900 mb-1.5">Create your account</h1>
          <p className="text-[15px] leading-relaxed text-surface-600 mb-6">
            Free tier included. No credit card required.
          </p>

          {/* Error banner */}
          {error && (
            <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              <svg
                className="w-4 h-4 shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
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
                <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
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

          <div className="mt-4 text-center text-sm text-surface-500">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700 transition-colors">
              Sign in
            </Link>
          </div>
        </div>

        {/* Supporting copy */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs text-surface-400 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            US-West &amp; EU-Central Clusters Online
          </div>

          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-surface-900 mb-2">
            Start building on real microcontrollers today.
          </h2>
          <p className="text-[15px] leading-relaxed text-surface-600">
            Your free account gives you instant access to ESP32, STM32, Arduino, and Raspberry Pi boards
            without any hardware to buy or software to install.
          </p>

          <div className="flex items-center justify-between text-xs text-surface-400 mt-6 pt-4 border-t border-surface-200">
            <span className="flex items-center gap-1.5">
              <ShieldIcon className="w-3.5 h-3.5" />
              JWT · TLS 1.3 Hardware Tunnel
            </span>
            <span>v2.4.0</span>
          </div>
        </div>

      </div>
    </div>
  );
}
