import hertzLogo from './assets/hertz-logo.png'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Hertz home">
          <img className="brand-logo" src={hertzLogo} alt="Hertz" />
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="/">Reservations</a>
          <a href="/">Special Offers</a>
          <a href="/">Locations</a>
          <a href="/">Vehicles</a>
          <a href="/">Product & Services</a>
          <a href="/">Chauffeur Drive</a>
        </nav>

        <div className="header-actions">
          <a href="/" className="utility-link language-link">
            <span className="globe-icon" aria-hidden="true"></span>
            EN/IN
          </a>
          <a href="/" className="utility-link login-link">
            Login/Sign-Up
          </a>
          <button className="menu-button" type="button" aria-label="Open menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main className="page-shell" aria-label="Page content"></main>

      <footer className="site-footer">
        <div className="footer-social" aria-label="Social links">
          <a href="/" className="social-icon youtube" aria-label="YouTube"></a>
          <a href="/" className="social-icon instagram" aria-label="Instagram"></a>
          <a href="/" className="social-icon twitter" aria-label="Twitter">
            t
          </a>
          <a href="/" className="social-icon facebook" aria-label="Facebook">
            f
          </a>
        </div>

        <div className="footer-grid">
          <section>
            <h2>Hertz.com</h2>
            <a href="/">Reservations</a>
            <a href="/">Special Offers</a>
            <a href="/">Locations</a>
            <a href="/">Vehicle Guide</a>
            <a href="/">Products & Services</a>
            <a href="/">Hertz Gold Plus Rewards</a>
            <a href="/">Site Map</a>
            <h2>Online Check In</h2>
            <a href="/">Online Check In</a>
          </section>

          <section>
            <h2>About Hertz</h2>
            <a href="/">Investor Relations</a>
            <a href="/">Careers</a>
            <a href="/">Press Room</a>
            <a href="/">Terms of Use</a>
          </section>

          <section>
            <h2>Car Rental Services in India</h2>
            <a href="/">Chauffeur Drive</a>
            <a href="/">Leasing</a>
            <a href="/">Special Events</a>
            <h2>Partners</h2>
            <a href="/">Air Partners</a>
            <a href="/">Rail Partners</a>
            <a href="/">Hotel Partners</a>
            <a href="/">Travel Partners</a>
            <a href="/">Service Partners</a>
            <a href="/">Auto Collision Rental Partners</a>
          </section>

          <section>
            <h2>Driving Guides</h2>
            <a href="/">Driving guide videos for Australia and New Zealand</a>
            <a href="/">Safe Driving in Australia</a>
            <a href="/">Driving tips videos for Europe and USA</a>
            <a href="/">Left & Right Hand Driving Matrix</a>
            <a href="/">General Self-drive Tips & Itineraries</a>
            <a href="/">Asia Driving Guide</a>
            <a href="/">Australia Driving Guide</a>
            <a href="/">Car Pickup at Perth Airport</a>
            <a href="/">New Zealand Self-drive Tips</a>
            <a href="/">Switzerland Driving Guide</a>
          </section>

          <section>
            <h2>Featured Products</h2>
            <a href="/">Hertz Collections</a>
            <a href="/">Hertz Connect</a>
            <h2>Business to Business</h2>
            <a href="/">Franchise Opportunities</a>
            <a href="/">Travel Agents</a>
            <a href="/">Login</a>
            <a href="/">GDS Tools</a>
            <a href="/">Travel Agent Contacts</a>
          </section>

          <section>
            <h2>Customer Support</h2>
            <a href="/">Contact Us</a>
            <a href="/">Car Rental Locations</a>
            <a href="/">Rental Cars</a>
            <a href="/">Frequent Traveler Credit</a>
            <a href="/">Request a Receipt</a>
          </section>
        </div>

        <div className="footer-legal">
          <p>© 2026 The Hertz Corporation.</p>
          <p>
            Hertz is committed to your privacy. For details, please read our
            <a href="/"> Privacy Policy</a> | <a href="/">GDPR</a>
          </p>
          <a href="/">Manage my Cookies</a>
        </div>
      </footer>
    </>
  )
}

export default App
