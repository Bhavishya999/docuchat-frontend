import { useState, type FormEvent } from 'react';
import { useNavigate } from '@tanstack/react-router';

function DocuIllustration() {
  return (
    <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-sm">
      {/* Glow behind document */}
      <ellipse cx="160" cy="150" rx="110" ry="80" fill="rgba(99,102,241,0.08)" />

      {/* Main document */}
      <rect x="60" y="40" width="140" height="180" rx="12" fill="#1e1e30" stroke="#2a2a40" strokeWidth="1.5"/>
      {/* Corner fold */}
      <path d="M172 40 L200 40 L200 68 L172 68 Z" fill="#2a2a40"/>
      <path d="M172 40 L200 68 L172 68 Z" fill="#6366f1" opacity="0.4"/>
      {/* Text lines */}
      <rect x="80" y="80" width="80" height="6" rx="3" fill="#2a2a40"/>
      <rect x="80" y="96" width="100" height="6" rx="3" fill="#2a2a40"/>
      <rect x="80" y="112" width="60" height="6" rx="3" fill="#2a2a40"/>
      <rect x="80" y="136" width="90" height="6" rx="3" fill="#6366f1" opacity="0.5"/>
      <rect x="80" y="152" width="70" height="6" rx="3" fill="#6366f1" opacity="0.5"/>
      <rect x="80" y="168" width="85" height="6" rx="3" fill="#6366f1" opacity="0.5"/>

      {/* Highlight on main doc */}
      <rect x="60" y="40" width="140" height="180" rx="12" fill="url(#docGlow)" opacity="0.3"/>

      {/* Background document (shadow) */}
      <rect x="80" y="20" width="140" height="180" rx="12" fill="#1a1a28" stroke="#222235" strokeWidth="1" opacity="0.6"/>

      {/* Chat bubble 1 */}
      <rect x="180" y="90" width="110" height="44" rx="12" fill="#1e1e30" stroke="#2a2a40" strokeWidth="1.5"/>
      <path d="M188 134 L180 146 L200 134 Z" fill="#1e1e30" stroke="#2a2a40" strokeWidth="1" strokeLinejoin="round"/>
      <rect x="192" y="102" width="60" height="5" rx="2.5" fill="#6366f1" opacity="0.7"/>
      <rect x="192" y="113" width="80" height="5" rx="2.5" fill="#6b6b8a" opacity="0.5"/>
      <rect x="192" y="124" width="50" height="5" rx="2.5" fill="#6b6b8a" opacity="0.5"/>

      {/* Chat bubble 2 */}
      <rect x="30" y="170" width="100" height="38" rx="12" fill="#1e1e30" stroke="#2a2a40" strokeWidth="1.5"/>
      <path d="M118 170 L130 162 L115 170 Z" fill="#1e1e30" stroke="#2a2a40" strokeWidth="1" strokeLinejoin="round"/>
      <circle cx="48" cy="189" r="4" fill="#8b5cf6" opacity="0.8"/>
      <circle cx="62" cy="189" r="4" fill="#8b5cf6" opacity="0.8"/>
      <circle cx="76" cy="189" r="4" fill="#8b5cf6" opacity="0.8"/>

      {/* Floating sparkles */}
      <circle cx="230" cy="55" r="3" fill="#6366f1" opacity="0.6"/>
      <circle cx="45" cy="65" r="2" fill="#8b5cf6" opacity="0.5"/>
      <circle cx="270" cy="175" r="2.5" fill="#6366f1" opacity="0.4"/>
      <circle cx="30" cy="140" r="2" fill="#8b5cf6" opacity="0.4"/>

      <defs>
        <radialGradient id="docGlow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    setIsLoading(true);
    // Simulate auth delay — replace with real API call when backend auth is added
    await new Promise(r => setTimeout(r, 800));
    setIsLoading(false);

    localStorage.setItem('docuchat_session', 'active');
    navigate({ to: '/', search: { page: 1, limit: 10, view_type: 'list' as const } });
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#0f0f1a' }}>

      {/* Left panel — branding + illustration */}
      <div
        className="hidden lg:flex flex-col flex-1 items-center justify-center px-16 py-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #13131f 0%, #0f0f1a 60%, #140e28 100%)' }}
      >
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(#2a2a40 1px, transparent 1px), linear-gradient(90deg, #2a2a40 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        {/* Gradient orb */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />

        <div className="relative z-10 flex flex-col items-center text-center max-w-md gap-8">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 40px rgba(99,102,241,0.4)' }}>
              D
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold text-white tracking-tight">DocuChat</h1>
              <p className="text-sm" style={{ color: '#6b6b8a' }}>RAG-powered document intelligence</p>
            </div>
          </div>

          {/* Illustration */}
          <DocuIllustration />

          {/* Tagline */}
          <div className="space-y-2">
            <p className="text-xl font-semibold text-white">
              Chat with your documents.<br />Get answers with citations.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: '#6b6b8a' }}>
              Upload PDFs and text files, then ask anything.<br />
              Every answer is grounded in your documents.
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {['📄 PDF & TXT', '🔍 Semantic Search', '💬 Source Citations', '⚡ Instant Answers'].map(f => (
              <span key={f} className="text-xs px-3 py-1.5 rounded-full font-medium"
                style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.25)' }}>
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — login form */}
      <div
        className="flex flex-col items-center justify-center w-full lg:w-[420px] flex-shrink-0 px-8 py-12 relative"
        style={{ background: '#13131f', borderLeft: '1px solid #1e1e30' }}
      >
        {/* Mobile brand */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            D
          </div>
          <span className="text-xl font-bold text-white">DocuChat</span>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">Welcome back</h2>
            <p className="text-sm mt-1" style={{ color: '#6b6b8a' }}>Sign in to your workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#a5a5c4' }}>
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: '#1e1e30', border: '1px solid #2a2a40', color: '#e2e2f0', caretColor: '#6366f1' }}
                onFocus={e => { e.currentTarget.style.borderColor = '#6366f1'; }}
                onBlur={e => { e.currentTarget.style.borderColor = '#2a2a40'; }}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#a5a5c4' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: '#1e1e30', border: '1px solid #2a2a40', color: '#e2e2f0', caretColor: '#6366f1' }}
                onFocus={e => { e.currentTarget.style.borderColor = '#6366f1'; }}
                onBlur={e => { e.currentTarget.style.borderColor = '#2a2a40'; }}
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-xs py-2.5 px-3 rounded-lg" style={{ color: '#f87171', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)' }}>
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
            >
              {isLoading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 pt-6" style={{ borderTop: '1px solid #1e1e30' }}>
            <p className="text-xs text-center" style={{ color: '#3b3b55' }}>
              DocuChat · Document intelligence platform
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
