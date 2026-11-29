import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { getInstagramBookingUrl, BRAND_INFO } from '../constants/config';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const bookingUrl = getInstagramBookingUrl('Booking');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
        <div className="container">
          <div className="navbar-inner">
            {/* Clean brand identity */}
            <a href="#hero" className="navbar-brand" onClick={closeMobileMenu}>
              {BRAND_INFO.name}
            </a>

            {/* Desktop Navigation */}
            <div className="navbar-desktop">
              <a href="#services" className="nav-link">Services</a>
              <a href="#how-it-works" className="nav-link">Process</a>
              <a href="#who-its-for" className="nav-link">Who It's For</a>
              <a href="#about" className="nav-link">About</a>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-nav-compact"
                aria-label="Book via Instagram DM"
              >
                <span>Booking</span>
                <ArrowRight size={13} strokeWidth={2.4} />
              </a>
            </div>

            {/* Mobile Hamburger Button with 44px tap target */}
            <button
              className={`navbar-hamburger ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="hamburger-line line-1" />
              <span className="hamburger-line line-2" />
              <span className="hamburger-line line-3" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`navbar-mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#services" className="mobile-nav-link" onClick={closeMobileMenu}>
            Services
          </a>
          <a href="#how-it-works" className="mobile-nav-link" onClick={closeMobileMenu}>
            Process
          </a>
          <a href="#who-its-for" className="mobile-nav-link" onClick={closeMobileMenu}>
            Who It's For
          </a>
          <a href="#about" className="mobile-nav-link" onClick={closeMobileMenu}>
            About
          </a>
          <div className="mobile-nav-cta">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', padding: '0.85rem 1.5rem' }}
              onClick={closeMobileMenu}
              aria-label="Book via Instagram DM"
            >
              <span>Booking</span>
              <ArrowRight size={15} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </nav>

      {/* Backdrop overlay on mobile */}
      {mobileMenuOpen && (
        <div
          className="navbar-mobile-backdrop"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}
