import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getInstagramBookingUrl, BRAND_INFO } from '../constants/config';
import './Navbar.css';

export default function Navbar() {
  const bookingUrl = getInstagramBookingUrl('Booking');

  return (
    <header className="navbar-wrapper">
      <div className="navbar-floating-container">
        {/* Brand identity in Burgundy (#632B3A) */}
        <a href="#hero" className="navbar-brand" aria-label="Home">
          {BRAND_INFO.name}
        </a>

        {/* Desktop Navigation Links & CTA — Hidden on mobile */}
        <nav className="navbar-desktop" aria-label="Main Navigation">
          <a href="#services" className="nav-link">Services</a>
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
        </nav>
      </div>
    </header>
  );
}
