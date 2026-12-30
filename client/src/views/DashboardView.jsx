import { Brand } from "../components/Brand.jsx";

export function DashboardView({
  user,
  users,
  usersLoading,
  error,
  onLogout,
  onRefreshUsers,
}) {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <Brand />
        <div className="dashboard-account">
          <span className="session-indicator">
            <span className="status-dot" />
            Secure session
          </span>
          <button className="logout-button" onClick={onLogout}>
            Log out
          </button>
        </div>
      </header>
      <main className="dashboard-main">
        <div className="dashboard-intro">
          <p className="eyebrow">YOUR ACCOUNT</p>
          <h1>Good to see you.</h1>
          <p className="dashboard-subtitle">
            Your account is protected and everything is up to date.
          </p>
        </div>

        {error && <p className="form-error dashboard-error" role="alert">{error}</p>}

        <section className="profile-card" aria-label="Signed-in account">
          <div className="profile-avatar">
            {user.email.charAt(0).toUpperCase()}
          </div>
          <div className="profile-details">
            <span className="profile-label">SIGNED IN AS</span>
            <strong>{user.email}</strong>
          </div>
          <div className="profile-status">
            <span className="status-dot" />
            Account active
          </div>
        </section>

        <section className="members-section" aria-labelledby="members-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DIRECTORY</p>
              <h2 id="members-title">Your community</h2>
              <p className="section-description">
                Accounts registered with Securely.
              </p>
            </div>
            <button
              className="refresh-button"
              onClick={onRefreshUsers}
              disabled={usersLoading}
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M16 9a6 6 0 0 0-10.2-3.9L4 7m0-4v4h4m-4 4a6 6 0 0 0 10.2 3.9L16 13m0 4v-4h-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {usersLoading ? "Refreshing" : "Refresh"}
            </button>
          </div>

          <div className="members-card">
            {usersLoading ? (
              <div className="members-message">
                <span className="spinner" />
                Loading accounts…
              </div>
            ) : users.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">◎</span>
                <strong>No accounts to show yet</strong>
                <span>New members will appear here.</span>
              </div>
            ) : (
              <ul className="member-list">
                {users.map((listedUser) => (
                  <li className="member-row" key={listedUser.id}>
                    <span className="member-avatar">
                      {listedUser.email.charAt(0).toUpperCase()}
                    </span>
                    <span className="member-info">
                      <strong>{listedUser.email}</strong>
                      <span>Securely member</span>
                    </span>
                    <span className="member-badge">ACTIVE</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
        <p className="dashboard-footnote">
          <span aria-hidden="true">✦</span>
          Your session is protected with secure, httpOnly cookies.
        </p>
      </main>
    </div>
  );
}
