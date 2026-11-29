import React from 'react';
import { Calendar, MessageSquare, ArrowRight } from 'lucide-react';
import { CALENDLY_URL, getInstagramBookingUrl } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './MiddleCTA.css';

export default function MiddleCTA() {
  const [sectionRef, isRevealed] = useScrollReveal(0.12);
  const instagramBookingUrl = getInstagramBookingUrl('Booking');

  return (
    <section className="section-wrapper middle-cta-section" ref={sectionRef}>
      <div className="container">
        <div className={`middle-cta-banner reveal-init ${isRevealed ? 'reveal-active' : ''}`}>
          <div className="middle-cta-content">
            <span className="middle-cta-kicker">DIRECT PARTNERSHIP</span>
            <h2 className="middle-cta-heading">
              Ready to Turn Inquiries Into Confirmed Consultations?
            </h2>
            <p className="middle-cta-subtext">
              Choose your preferred path below to discuss tailored patient acquisition for your clinic.
            </p>

            <div className="middle-cta-actions">
              {/* Primary Action: Calendly Demo Call */}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-calendly"
                aria-label="Book Free Strategy Call on Calendly"
              >
                <Calendar size={18} strokeWidth={2.2} />
                <span>Book Free Strategy Call</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </a>

              {/* Secondary Action: Instagram DM */}
              <a
                href={instagramBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-instagram"
                aria-label="DM Booking on Instagram"
              >
                <MessageSquare size={18} strokeWidth={2.2} />
                <span>Booking</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
