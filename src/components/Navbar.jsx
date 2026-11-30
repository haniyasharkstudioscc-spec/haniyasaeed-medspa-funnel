import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { getInstagramBookingUrl, BRAND_INFO } from '../constants/config';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const bookingUrl = getInstagramBookingUrl('Booking');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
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
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${mobileMenuOpen ? 'mobile-menu-active' : ''}`}>
        <div className="navbar-container">
          {/* Brand Identity on the Left - Blends Naturally with Navbar Background */}
          <a href="#hero" className="navbar-brand" onClick={closeMobileMenu} aria-label="Home">
            {BRAND_INFO.name}
          </a>

          {/* Desktop Navigation Links & CTA on the Right */}
          <div className="navbar-desktop">
            <a href="#services" className="nav-link">Services</a>
            <a href="#the-gap" className="nav-link">The Gap</a>
            <a href="#how-it-works" className="nav-link">Process</a>
            <a href="#who-its-for" className="nav-link">Who It's For</a>
            <a href="#about" className="nav-link">About</a>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-nav-booking"
              aria-label="Book via Instagram DM"
            >
              <span>Booking</span>
              <ArrowRight size={13} strokeWidth={2.4} />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Slide-Out Drawer Navigation */}
        <div className={`navbar-mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-links">
            <a href="#services" className="mobile-nav-link" onClick={closeMobileMenu}>
              Services
            </a>
            <a href="#the-gap" className="mobile-nav-link" onClick={closeMobileMenu}>
              The Gap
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
          </div>
          <div className="mobile-drawer-cta">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-booking-btn"
              onClick={closeMobileMenu}
              aria-label="Book via Instagram DM"
            >
              <span>Booking</span>
              <ArrowRight size={15} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </nav>

      {/* Dimmed backdrop overlay when drawer is open */}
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
