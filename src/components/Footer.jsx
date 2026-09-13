import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Footer Navigation Columns */}
        <div className="footer-columns">
          <div className="footer-col">
            <h3 className="col-heading">Support</h3>
            <ul className="footer-links">
              <li><a href="#help">Help Center</a></li>
              <li><a href="#aircover">AirCover</a></li>
              <li><a href="#anti-discrimination">Anti-discrimination</a></li>
              <li><a href="#disability-support">Disability support</a></li>
              <li><a href="#cancellation">Cancellation options</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="col-heading">Hosting</h3>
            <ul className="footer-links">
              <li><a href="#airbnb-your-home">Airbnb your home</a></li>
              <li><a href="#aircover-hosts">AirCover for Hosts</a></li>
              <li><a href="#hosting-resources">Hosting resources</a></li>
              <li><a href="#community-forum">Community forum</a></li>
              <li><a href="#responsible-hosting">Hosting responsibly</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="col-heading">Airbnb</h3>
            <ul className="footer-links">
              <li><a href="#newsroom">Newsroom</a></li>
              <li><a href="#features">New features</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#investors">Investors</a></li>
              <li><a href="#gift-cards">Gift cards</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        {/* Bottom Legal & Preferences Bar */}
        <div className="footer-bottom-bar">
          <div className="legal-links">
            <span>© 2026 Airbnb, Inc.</span>
            <span className="dot">•</span>
            <a href="#privacy">Privacy</a>
            <span className="dot">•</span>
            <a href="#terms">Terms</a>
            <span className="dot">•</span>
            <a href="#sitemap">Sitemap</a>
            <span className="dot">•</span>
            <a href="#company-details">Company details</a>
          </div>
          <div className="preference-links">
            <button type="button" className="pref-btn">
              <svg viewBox="0 0 16 16" className="globe-small-icon" aria-hidden="true">
                <path d="M8 0a8 8 0 1 0 8 8 8.009 8.009 0 0 0-8-8zm5.94 7h-2.17a14.24 14.24 0 0 0-.45-3.69 6.03 6.03 0 0 1 2.62 3.69zm-4.32 0H6.38a12.24 12.24 0 0 1 .42-3.8 6.64 6.64 0 0 1 2.4 0 12.24 12.24 0 0 1 .42 3.8zM8 1.95c.57 0 1.25.7 1.83 2.05H6.17C6.75 2.65 7.43 1.95 8 1.95zM2.06 7A6.03 6.03 0 0 1 4.68 3.31 14.24 14.24 0 0 0 4.23 7H2.06zm0 2h2.17c.1.1.28 1.34.45 3.69A6.03 6.03 0 0 1 2.06 9zm4.32 0h3.24a12.24 12.24 0 0 1-.42 3.8 6.64 6.64 0 0 1-2.4 0A12.24 12.24 0 0 1 6.38 9zM8 14.05c-.57 0-1.25-.7-1.83-2.05h3.66c-.58 1.35-1.26 2.05-1.83 2.05zm3.68-.36c.17-1.12.35-2.37.45-3.69h2.17a6.03 6.03 0 0 1-2.62 3.69z" />
              </svg>
              <span>English (US)</span>
            </button>
            <button type="button" className="pref-btn">
              <span>$ USD</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
