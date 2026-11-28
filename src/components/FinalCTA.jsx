import React from 'react';
import { getInstagramBookingUrl } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FinalCTA.css';

export default function FinalCTA() {
  const [ctaRef, ctaRevealed] = useScrollReveal();
  const bookingUrl = getInstagramBookingUrl('Booking');

  return (
    <section className="final-cta-section" id="cta">
      <div className="container">
        <div
          ref={ctaRef}
          className={`final-cta-content reveal-init ${ctaRevealed ? 'reveal-active' : ''}`}
        >
          {/* Subtle Ambient Backlight Glow */}
          <div className="final-cta-ambient-glow" aria-hidden="true" />

          <h2 className="final-cta-heading">Ready to Get Started?</h2>
          <p className="final-cta-supporting">
            Let's turn more patient inquiries into booked appointments.
          </p>

          <div className="final-cta-button-container">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-cta-booking"
              aria-label="Direct message Booking on Instagram"
            >
              Booking
            </a>
          </div>

          <p className="final-cta-caption">
            Direct Instagram DM conversation • Pre-filled for immediate response
          </p>
        </div>
      </div>
    </section>
  );
}
