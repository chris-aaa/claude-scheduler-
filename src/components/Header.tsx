export function Header({ onHome }: { onHome: () => void }) {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <button className="brand" onClick={onHome} aria-label="AAA Travel — go to home">
          <img className="brand-logo" src="/aaa-logo.svg" alt="AAA" width={73} height={44} />
          <span className="brand-text">Travel</span>
        </button>

        <nav className="site-nav" aria-label="Primary">
          <a href="#destinations">Destinations</a>
          <a href="#how">How it works</a>
          <a href="#advisors">Our advisors</a>
        </nav>

        <div className="site-header-actions">
          <a className="header-phone" href="tel:18005551234">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            1-800-555-1234
          </a>
          <a className="btn btn-outline header-signin" href="#account">Sign in</a>
        </div>
      </div>
    </header>
  )
}
