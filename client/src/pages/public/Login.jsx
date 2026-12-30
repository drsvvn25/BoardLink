import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { EyeIcon, EyeOffIcon, ShieldIcon, WifiIcon } from '../../components/ui/Icons';

const boardTags = ['ESP32-S3', 'STM32 Nucleo', 'Arduino R4', 'Pico W', 'BLE 5', 'CAN Bus'];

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
            <span className="flex-1 text-center py-1.5 rounded-md bg-white border border-surface-200 shadow-xs text-surface-900 text-sm font-semibold">
              Sign In
            </span>
            <Link
              to="/register"
              className="flex-1 text-center py-1.5 rounded-md text-surface-500 text-sm font-medium hover:text-surface-700 transition-colors"
            >
              Create Account
            </Link>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-surface-900 mb-1.5">Welcome back</h1>
          <p className="text-[15px] leading-relaxed text-surface-600 mb-6">
            Sign in to manage your hardware reservations and workspaces.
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

          <div className="mt-4 text-center text-sm text-surface-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-primary-600 font-medium hover:text-primary-700 transition-colors">
              Create one free
            </Link>
          </div>

          {/* Security note */}
          <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-surface-400 border-t border-surface-100 pt-5">
            <WifiIcon className="w-3.5 h-3.5" />
            Secured with TLS 1.3 end-to-end encryption
          </div>
        </div>

        {/* Supporting copy */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs text-surface-400 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            US-West &amp; EU-Central Clusters Online
          </div>

          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-surface-900 mb-2">
            Remote access to physical microcontrollers.
          </h2>
          <p className="text-[15px] leading-relaxed text-surface-600">
            Reserve ESP32, STM32, Arduino, and Raspberry Pi boards, stream live UART serial output,
            and flash firmware from your browser.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {boardTags.map(tag => (
              <span key={tag} className="text-xs text-surface-500 bg-white border border-surface-200 rounded-full px-2.5 py-1">
                {tag}
              </span>
            ))}
          </div>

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
