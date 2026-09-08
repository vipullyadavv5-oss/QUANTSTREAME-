import React, { useState } from 'react';

/**
 * Authentication Login Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Serves as the user authentication portal for accessing the QuantStream platform.
 * - Handles email/password form inputs and provides navigation links to Signup and Forgot Password.
 * - In Phase 0, authentication backends (OAuth / JWT / DB) are standby placeholders.
 *   Submitting the form navigates directly to the main Terminal Dashboard.
 */
export default function LoginPage({ onNavigate }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Phase 0 Standby: Simulate successful login and direct to Dashboard
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center items-center select-none">
      <div className="w-full flex flex-col lg:flex-row items-stretch justify-between p-unit-lg lg:p-unit-2xl gap-unit-xl max-w-[1440px] mx-auto">
        
        {/* LEFT SIDE: Architectural Telemetry & QuantStream Brand Pipeline */}
        <div className="w-full lg:w-[46%] flex flex-col justify-between py-unit-base lg:py-unit-xl">
          <div className="flex flex-col gap-unit-lg">
            {/* Brand Wordmark & Pipeline Status Pill */}
            <div className="flex flex-wrap items-center justify-between gap-unit-md cursor-pointer" onClick={() => onNavigate('landing')}>
              <div className="flex items-center gap-unit-sm">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary shadow-sm">
                  <span className="material-symbols-outlined text-xl">query_stats</span>
                </div>
                <span className="font-headline-md text-headline-md tracking-tight text-on-surface font-semibold">
                  QuantStream
                </span>
              </div>
              <div className="inline-flex items-center gap-unit-xs px-unit-sm py-unit-2xs rounded-full bg-surface-container text-on-secondary-container shadow-xs">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                <span className="font-label-caps text-label-caps text-on-surface-variant font-medium">DATA PIPELINE IN PROGRESS</span>
              </div>
            </div>

            {/* Typography Statement */}
            <div className="flex flex-col gap-unit-sm mt-unit-base">
              <h1 className="font-display-xl text-3xl lg:text-4xl font-bold tracking-tight text-on-surface">
                Turn Market Data Into Better Decisions.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                Access real-time market intelligence, technical analysis, and actionable conviction scores in one place.
              </p>
            </div>

            {/* Vector Data Pipeline Visualization */}
            <div className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/30 p-unit-lg shadow-xs flex flex-col gap-unit-base relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-unit-xs">
                  <span className="material-symbols-outlined text-primary text-headline-sm">hub</span>
                  <span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">QuantStream Intelligence</span>
                </div>
                <span className="font-mono-data-sm text-mono-data-sm text-primary bg-primary-fixed/20 px-unit-xs py-unit-2xs rounded font-medium">
                  PHASE 0 READY
                </span>
              </div>

              {/* Vector Graphic Line */}
              <div className="w-full relative py-unit-sm">
                <svg className="w-full h-20 overflow-visible" fill="none" viewBox="0 0 520 90">
                  <line x1="0" y1="45" x2="520" y2="45" stroke="#dee1f7" strokeDasharray="3 3" />
                  <path d="M0,45 C65,15 130,75 195,45 C260,15 290,70 325,45 C370,18 410,65 520,45" fill="none" stroke="#00657a" strokeWidth="2" />
                  <g transform="translate(65,45)"><circle r="6" fill="#faf8ff" /><circle r="3.5" fill="#00657a" /></g>
                  <g transform="translate(195,45)"><circle r="6" fill="#faf8ff" /><circle r="3.5" fill="#007f9a" /></g>
                  <g transform="translate(325,45)"><circle r="6" fill="#faf8ff" /><circle r="3.5" fill="#006947" /></g>
                  <g transform="translate(455,45)"><circle r="6" fill="#faf8ff" /><circle r="3.5" fill="#006947" /></g>
                </svg>
                <div className="grid grid-cols-4 gap-unit-xs mt-unit-xs text-center font-mono text-[11px] text-secondary">
                  <span>01 CAPTURE</span>
                  <span>02 STREAM</span>
                  <span>03 ANALYZE</span>
                  <span>04 VISUALIZE</span>
                </div>
              </div>
            </div>

            {/* Validation Badges */}
            <div className="flex flex-wrap items-center gap-unit-md pt-unit-xs">
              <div className="flex items-center gap-unit-xs">
                <span className="material-symbols-outlined text-tertiary text-headline-sm">check_circle</span>
                <span className="font-body-sm text-body-sm text-on-surface font-medium">Real-time market data</span>
              </div>
              <div className="flex items-center gap-unit-xs">
                <span className="material-symbols-outlined text-tertiary text-headline-sm">check_circle</span>
                <span className="font-body-sm text-body-sm text-on-surface font-medium">Technical analysis</span>
              </div>
              <div className="flex items-center gap-unit-xs">
                <span className="material-symbols-outlined text-tertiary text-headline-sm">check_circle</span>
                <span className="font-body-sm text-body-sm text-on-surface font-medium">Unified Conviction Score</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Elevated Authentication Workspace */}
        <div className="w-full lg:w-[50%] flex items-center justify-center p-unit-sm lg:p-unit-lg">
          <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant/30 p-unit-xl sm:p-unit-2xl rounded-xl shadow-md flex flex-col gap-unit-lg">
            
            <div className="flex flex-col gap-unit-2xs">
              <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider font-semibold">SECURE LOGIN</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-semibold">Welcome back</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Sign in to access the QuantStream terminal.</p>
            </div>

            {/* Social Google Login Simulation Button */}
            <button 
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="w-full py-2.5 px-unit-md bg-surface-container-low hover:bg-surface-container text-on-surface font-body-md rounded-lg flex items-center justify-center gap-unit-sm transition duration-150 border border-outline-variant/30"
            >
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-unit-2xs">
              <div className="w-full h-px bg-outline-variant/30"></div>
              <span className="absolute px-unit-sm bg-surface-container-lowest font-mono-data-sm text-[11px] text-on-surface-variant uppercase">
                or continue with email
              </span>
            </div>

            {/* Form */}
            <form className="flex flex-col gap-unit-md" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-unit-2xs">
                <label className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider">Email Address</label>
                <div className="relative flex items-center">
                  <input 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-unit-base py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md font-body-md border border-outline-variant/50 focus:outline-none focus:border-primary transition duration-150"
                  />
                  <span className="material-symbols-outlined absolute right-3 text-outline text-headline-sm pointer-events-none">alternate_email</span>
                </div>
              </div>

              <div className="flex flex-col gap-unit-2xs">
                <label className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider">Password</label>
                <div className="relative flex items-center">
                  <input 
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-unit-base py-2.5 pr-10 rounded-lg bg-surface-container-low text-on-surface text-body-md font-body-md border border-outline-variant/50 focus:outline-none focus:border-primary transition duration-150"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-secondary hover:text-on-surface focus:outline-none p-1"
                  >
                    <span className="material-symbols-outlined text-headline-sm">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-unit-2xs">
                <label className="inline-flex items-center gap-unit-xs cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-surface-container-low text-primary focus:ring-0 cursor-pointer" />
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Remember device</span>
                </label>
                <button 
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="font-body-sm text-body-sm text-primary hover:underline font-medium"
                >
                  Forgot password?
                </button>
              </div>

              <button 
                type="submit"
                className="w-full mt-unit-xs py-3 px-unit-base bg-primary hover:bg-primary-container text-on-primary font-headline-sm rounded-lg shadow-xs transition duration-150 flex items-center justify-center gap-unit-xs cursor-pointer font-semibold"
              >
                <span>Sign In to QuantStream</span>
                <span className="material-symbols-outlined text-headline-sm">arrow_forward</span>
              </button>
            </form>

            <div className="flex items-center justify-center gap-unit-xs pt-unit-xs">
              <span className="font-body-sm text-body-sm text-on-surface-variant">Don't have an account?</span>
              <button 
                onClick={() => onNavigate('signup')}
                className="font-body-sm text-body-sm text-primary hover:underline font-semibold"
              >
                Create an account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
