import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { EyeIcon, EyeOffIcon, ShieldIcon, WifiIcon } from '../../components/ui/Icons';

export default function Login() {
  const [form, setForm]               = useState({ email: '', password: '' });
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* ── LEFT PANEL ─────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy-700 flex-col justify-between p-10 relative overflow-hidden">
        {/* Background pattern */}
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

        {/* Main copy */}
        <div className="relative flex-1 flex flex-col justify-center py-12">
          <h2 className="text-4xl font-bold text-white leading-tight mb-5">
            Remote access to physical microcontrollers.
          </h2>
          <p className="text-white/60 text-base leading-relaxed max-w-sm">
            Reserve ESP32, STM32, Arduino, and Raspberry Pi boards, stream live UART serial output,
            and flash firmware from your browser.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {['ESP32-S3', 'STM32 Nucleo', 'Arduino R4', 'Pico W', 'BLE 5', 'CAN Bus'].map(tag => (
              <span key={tag} className="bg-white/10 border border-white/15 text-white/70 text-xs font-medium px-3 py-1.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative flex items-center justify-between text-xs text-white/30 pt-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <ShieldIcon className="w-3.5 h-3.5" />
              JWT · TLS 1.3 Hardware Tunnel
            </span>
          </div>
          <span>v2.4.0</span>
        </div>
      </div>

      {/* ── RIGHT PANEL ────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-sm">

          {/* Tab switcher */}
          <div className="flex border border-surface-200 rounded-xl p-1 mb-8">
            <span className="flex-1 text-center py-2 rounded-lg bg-navy-700 text-white text-sm font-semibold">
              Sign In
            </span>
            <Link
              to="/register"
              className="flex-1 text-center py-2 rounded-lg text-surface-500 text-sm font-medium hover:text-surface-700 transition-colors"
            >
              Create Account
            </Link>
          </div>

          <h1 className="text-2xl font-bold text-surface-900 mb-1">Welcome back</h1>
          <p className="text-surface-500 text-sm mb-7">
            Sign in to manage your hardware reservations and workspaces.
          </p>

          {/* Error banner */}
          {error && (
            <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <span className="shrink-0 mt-0.5 w-4 h-4 text-red-500">⚠</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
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
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-surface-700">
                  Password <span className="text-primary-600">*</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword
                    ? <EyeOffIcon className="w-4 h-4" />
                    : <EyeIcon    className="w-4 h-4" />
                  }
                </button>
              </div>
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
              {loading ? 'Signing in…' : 'Sign In to Dashboard'}
            </button>
          </form>

          {/* Terms */}
          <p className="text-xs text-surface-400 text-center mt-5 leading-relaxed">
            By signing in, you agree to the{' '}
            <Link to="/" className="text-primary-600 hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link to="/" className="text-primary-600 hover:underline">Privacy Policy</Link>.
          </p>

          <div className="mt-6 text-center text-sm text-surface-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-primary-600 font-medium hover:text-primary-700 transition-colors">
              Create one free
            </Link>
          </div>

          {/* Security note */}
          <div className="mt-8 flex items-center justify-center gap-1.5 text-xs text-surface-300">
            <WifiIcon className="w-3.5 h-3.5" />
            Secured with TLS 1.3 end-to-end encryption
          </div>
        </div>
      </div>

    </div>
  );
}
