import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, CheckCircleIcon, ShieldIcon } from '../../components/ui/Icons';

export default function ForgotPassword() {
  const [email, setEmail]       = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call — replace with real endpoint
    await new Promise(resolve => setTimeout(resolve, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-surface-50 flex items-center justify-center px-4 py-16 animate-fade-in">
      <div className="w-full max-w-sm">

        {/* Logo mark */}
        <div className="flex justify-center mb-7">
          <div className="w-11 h-11 rounded-lg bg-navy-700 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h-2V4zm0 14v2h-2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z" />
            </svg>
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          {!submitted ? (
            <>
              <div className="text-center mb-6">
                <h1 className="text-2xl font-semibold tracking-tight text-surface-900 mb-2">Reset your password</h1>
                <p className="text-[15px] leading-relaxed text-surface-600">
                  Enter the email address linked to your BoardLink account and we&apos;ll send you a reset link.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-surface-700">
                    Email address <span className="text-primary-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="input-field"
                    autoFocus
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !email}
                  className="btn-primary w-full py-3 text-sm"
                >
                  {loading ? (
                    <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                  ) : null}
                  {loading ? 'Sending…' : 'Send Reset Link'}
                </button>
              </form>

              <div className="mt-5 flex items-center justify-center gap-1.5 text-xs text-surface-400 border-t border-surface-100 pt-5">
                <ShieldIcon className="w-3.5 h-3.5" />
                Reset links expire after 15 minutes.
              </div>
            </>
          ) : (
            <div className="text-center py-4">
              <CheckCircleIcon className="w-11 h-11 text-emerald-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold tracking-tight text-surface-900 mb-2">Check your inbox</h2>
              <p className="text-[15px] leading-relaxed text-surface-600 mb-6">
                If <span className="font-medium text-surface-700">{email}</span> is linked to a BoardLink account,
                you&apos;ll receive a password reset link within a minute. Check your spam folder if it doesn&apos;t arrive.
              </p>
              <button
                onClick={() => { setSubmitted(false); setEmail(''); }}
                className="btn-outline text-sm py-2 px-5"
              >
                Try a different email
              </button>
            </div>
          )}

          {/* Back link */}
          <div className="mt-6 pt-5 border-t border-surface-100 flex justify-center">
            <Link
              to="/login"
              className="flex items-center gap-1.5 text-sm text-surface-500 hover:text-primary-600 transition-colors font-medium"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              Back to Sign In
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
