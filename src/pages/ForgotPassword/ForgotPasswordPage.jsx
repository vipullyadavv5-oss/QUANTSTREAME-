import React, { useState } from 'react';

/**
 * Forgot Password Reset Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Allows users to request password reset instructions by entering their registered email.
 * - Displays success feedback state upon form submission before redirecting to Login.
 */
export default function ForgotPasswordPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 select-none">
      <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-8 shadow-md space-y-6">
        
        {/* Brand Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-on-primary font-bold shadow-xs">
              <span className="material-symbols-outlined text-xl">query_stats</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-on-surface">QuantStream</span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant">
            RESET ACCESS
          </span>
        </div>

        {!submitted ? (
          <>
            <div>
              <h2 className="text-2xl font-bold text-on-surface tracking-tight">Forgot password?</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Enter your registered email address and we'll send you instructions to reset your account password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-on-surface mb-1.5 font-medium">
                  Registered Email Address
                </label>
                <div className="relative flex items-center">
                  <input 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="analyst@quantstream.io"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/50 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                  <span className="material-symbols-outlined absolute right-3 text-outline text-lg pointer-events-none">alternate_email</span>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 px-4 bg-primary hover:bg-primary-container text-on-primary font-semibold text-sm rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>Send Reset Instructions</span>
                <span className="material-symbols-outlined text-base">send</span>
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-12 h-12 rounded-full bg-tertiary-container/20 text-tertiary flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-2xl">mark_email_read</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-on-surface">Reset email sent!</h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Instructions have been sent to <span className="font-semibold text-on-surface">{email}</span>. Please check your inbox.
              </p>
            </div>
          </div>
        )}

        <div className="text-center pt-2 border-t border-outline-variant/20">
          <button 
            onClick={() => onNavigate('login')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            <span>Back to Sign In</span>
          </button>
        </div>
      </div>
    </div>
  );
}
