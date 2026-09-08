import React, { useState } from 'react';

/**
 * Account Creation / Signup Page Component
 * 
 * PURPOSE FOR FACULTY / INSTRUCTORS:
 * - Provides the account registration form for new quantitative platform users.
 * - Collects Full Name, Email, Password, and Terms Confirmation.
 * - In Phase 0 standby state, submitting the form simulates account setup and redirects to the Dashboard.
 */
export default function SignupPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match. Please re-enter.");
      return;
    }
    // Phase 0 Standby: Simulate successful account creation and redirect to Dashboard
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 lg:p-14 select-none">
      <main className="w-full max-w-[1360px] min-h-[760px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* LEFT COLUMN: Brand, Headline, Value Prop & Workflow Visual */}
        <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-between py-4 space-y-8">
          
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-on-primary font-bold shadow-xs">
                <span className="material-symbols-outlined text-xl">query_stats</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-on-surface">QuantStream</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container border border-outline-variant/30 text-[11px] font-mono font-medium text-on-surface-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              <span>DATA PIPELINE IN PROGRESS</span>
            </div>
          </div>

          <div className="space-y-4 max-w-xl">
            <h1 className="text-4xl lg:text-[46px] font-extrabold tracking-tight text-on-surface leading-[1.15]">
              Start Your <br/>
              <span className="text-primary">QuantStream Journey.</span>
            </h1>
            <p className="text-base lg:text-lg text-on-surface-variant font-normal leading-relaxed">
              Turn market data into clear, actionable insights. Built for high-conviction quantitative decision making with zero distraction.
            </p>
          </div>

          {/* Workflow Diagram Card */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 lg:p-7 shadow-xs space-y-5 max-w-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-primary">QuantStream Engine</span>
                <span className="text-xs text-outline-variant">•</span>
                <span className="text-[11px] font-mono text-on-surface-variant">PHASE 0 ARCHITECTURE</span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-medium">Workflow</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {[
                { step: "01 CAPTURE", name: "Market Ingest" },
                { step: "02 STREAM", name: "WebSocket Pipeline" },
                { step: "03 ANALYZE", name: "Signal Synthesis" },
                { step: "04 DECIDE", name: "Conviction Score" }
              ].map((s, idx) => (
                <div key={idx} className="flex flex-col space-y-1">
                  <span className="text-[10px] font-mono text-primary font-bold">{s.step}</span>
                  <span className="text-xs font-medium text-on-surface">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Signup Form Card */}
        <div className="lg:col-span-6 xl:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-[460px] bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-8 shadow-md space-y-6">
            
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-primary font-semibold">GET STARTED</span>
              <h2 className="text-2xl font-bold text-on-surface tracking-tight mt-1">Create your account</h2>
              <p className="text-sm text-on-surface-variant mt-1">Institutional quantitative intelligence platform.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-on-surface mb-1.5 font-medium">Full Name</label>
                <input 
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Bhumesh Kumar"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/50 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-on-surface mb-1.5 font-medium">Work Email</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="analyst@quantstream.io"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/50 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-on-surface mb-1.5 font-medium">Password</label>
                <input 
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/50 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-on-surface mb-1.5 font-medium">Confirm Password</label>
                <input 
                  type="password"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/50 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input 
                  type="checkbox"
                  name="agreeTerms"
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer"
                />
                <label htmlFor="agreeTerms" className="text-xs text-on-surface-variant cursor-pointer">
                  I agree to the <span className="text-on-surface underline font-medium">Terms of Service</span> and <span className="text-on-surface underline font-medium">Privacy Policy</span>.
                </label>
              </div>

              <button 
                type="submit"
                className="w-full py-3 px-4 bg-primary hover:bg-primary-container text-on-primary font-semibold text-sm rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2 mt-2"
              >
                <span>Create QuantStream Account</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </form>

            <div className="text-center pt-2">
              <span className="text-xs text-on-surface-variant">Already have an account? </span>
              <button 
                onClick={() => onNavigate('login')}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
