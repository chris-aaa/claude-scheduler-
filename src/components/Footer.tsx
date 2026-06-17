export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="footer-brand">
          <div className="brand brand--footer">
            <span className="brand-mark" aria-hidden>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </span>
            <span className="brand-text">Wanderwell <em>Travel</em></span>
          </div>
          <p className="footer-tag">
            Real human advisors. No planning fees. Trips you'll actually take.
          </p>
        </div>

        <div className="footer-cols">
          <div>
            <h4>Plan</h4>
            <a href="#">Popular destinations</a>
            <a href="#">Cruises</a>
            <a href="#">All-inclusive</a>
            <a href="#">Group travel</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#">About us</a>
            <a href="#">Our advisors</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#">Help center</a>
            <a href="#">Manage booking</a>
            <a href="#">Travel insurance</a>
            <a href="#">Member benefits</a>
          </div>
        </div>
      </div>
      <div className="footer-bar">
        <div className="container footer-bar-inner">
          <span>© {new Date().getFullYear()} Wanderwell Travel. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
