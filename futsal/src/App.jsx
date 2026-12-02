import { useState } from "react";
import "./App.css";
import FutsalShowcase from "./assets/component/FutsalShowcase";
import HowToBook from "./assets/component/HowToBook";
import Features from "./assets/component/features";
import BookingForm from "./assets/component/BookingForm";

const NAV_LINKS = [
  { href: "#courts", label: "Our courts" },
  { href: "#experience", label: "The experience" },
  { href: "#how-to-book", label: "How to book" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
      <div className="website">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <h1>Ritik</h1>
          <span>FUTSAL CLUB</span>
        </div>

        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a href="#booking" className="book-btn">
            Book a court <span>↗</span>
          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      {menuOpen && (
        <div className="mobile-menu">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#booking" className="mobile-book-btn" onClick={closeMenu}>
            Book a court <span>↗</span>
          </a>
        </div>
      )}

     
      {/* MAIN CONTENT */}
      <main>
        {/* HERO SECTION */}
        <section className="hero" id="courts">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="pill-dot" />
            KATHMANDU SPIRIT · FIVE-A-SIDE SOUL
          </div>

          <h2>
            YOUR SQUAD.
            <br />
            <span>YOUR GROUND.</span>
          </h2>

          <p className="description">
            Big energy. Better football. Get your team together on our
            floodlit artificial grass pitch, built for fast five-a-side matches.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>7 AM – 10 PM</strong>
              <span>Daily Hours</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>NPR 1,600</strong>
              <span>Per Hour</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>5v5 TURF</strong>
              <span>Floodlit Pitch</span>
            </div>
          </div>
        </div>

        {/* HERO BOTTOM LINE */}
        <div className="section-bottom-bar hero-info">
          <span>03 / COURT SURFACES</span>
          <span>5-A-SIDE / ALL HEART</span>
        </div>
      </section>
      
        <FutsalShowcase />
        <HowToBook />
        <Features />
        <BookingForm />
      </main>
      

      {/* FOOTER */}
      
        <footer className="simple-footer">

        <div className="footer-logo">
          <h2>Ritik</h2>
          <span>FUTSAL CLUB</span>
        </div>

        <div className="footer-copyright">
          © 2026 Ritik Futsal Club. All rights reserved.
        </div>

        <div className="footer-tagline">
          FIVE-A-SIDE / ALL HEART
        </div>

        </footer>


    </div>
  );
  
}

export default App;
