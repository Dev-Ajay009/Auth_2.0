import { Brand } from "../components/Brand.jsx";

export function AuthView({ mode, error, submitting, onSubmit, onToggleMode }) {
  const registering = mode === "register";
  const submitLabel = submitting
    ? "Please wait…"
    : registering
      ? "Create account"
      : "Log in";

  return (
    <div className="auth-page">
      <header className="site-header">
        <Brand />
        <div className="header-note">
          <span className="status-dot" />
          Privacy-first by design
        </div>
      </header>

      <main className="auth-layout">
        <section className="hero-panel" aria-labelledby="hero-title">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              A calmer kind of security
            </p>
            <h1 id="hero-title">
              Your space.
              <br />
              <span>Protected.</span>
            </h1>
            <p className="hero-description">
              A simpler, safer way to access the things that matter. Your
              account stays yours, from sign in to sign out.
            </p>
            <div className="security-points">
              <div className="security-point">
                <span className="point-check" aria-hidden="true">✓</span>
                <span>Passwords securely hashed</span>
              </div>
              <div className="security-point">
                <span className="point-check" aria-hidden="true">✓</span>
                <span>Private, protected sessions</span>
              </div>
            </div>
          </div>
          <div className="hero-footer">
            <span className="hero-footer-mark">S</span>
            <span>Thoughtful security. Nothing extra.</span>
          </div>
        </section>

        <section className="auth-panel" aria-labelledby="auth-title">
          <div className="auth-panel-inner">
            <div className="auth-badge">
              <span className="badge-lock" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <rect x="4.25" y="8.5" width="11.5" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6.75 8.5V6a3.25 3.25 0 0 1 6.5 0v2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              SECURE ACCOUNT
            </div>
            <h2 id="auth-title">
              {registering ? "Create your account" : "Welcome back"}
            </h2>
            <p className="auth-subtitle">
              {registering
                ? "A few details and you're all set."
                : "Sign in to pick up right where you left off."}
            </p>

            <form className="auth-form" onSubmit={onSubmit}>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
              <div className="password-label">
                <label htmlFor="password">Password</label>
                {registering && <span>8 characters minimum</span>}
              </div>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete={registering ? "new-password" : "current-password"}
                minLength="8"
                maxLength="72"
                required
              />
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="submit-button" disabled={submitting}>
                <span>{submitLabel}</span>
                {!submitting && (
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </form>

            <div className="auth-switch">
              <span>
                {registering ? "Already have an account?" : "New to Securely?"}
              </span>
              <button className="text-button" type="button" onClick={onToggleMode}>
                {registering ? "Sign in" : "Create an account"}
              </button>
            </div>

            <div className="privacy-note">
              <span aria-hidden="true">✦</span>
              Your password is never stored in plain text.
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Securely</span>
        <span className="footer-separator" />
        <span>Made for peace of mind</span>
      </footer>
    </div>
  );
}
