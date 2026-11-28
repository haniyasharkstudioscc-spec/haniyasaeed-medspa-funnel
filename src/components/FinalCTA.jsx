import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INSTAGRAM_DM_URL } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FinalCTA.css';

export default function FinalCTA() {
  const [ctaRef, ctaRevealed] = useScrollReveal();

  return (
    <section className="final-cta-section" id="cta">
      <div className="container">
        <div
          ref={ctaRef}
          className={`final-cta-content reveal-init ${ctaRevealed ? 'reveal-active' : ''}`}
        >
          <h2 className="final-cta-heading">Ready to Turn Inquiries Into Booked Appointments?</h2>
          <p className="final-cta-supporting">
            Let's build a dedicated, high-converting patient acquisition system tailored to your clinic.
          </p>

          <div>
            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-cta-final"
              aria-label="Book a Free Strategy Call via Direct Message"
            >
              <span>Book a Free Strategy Call</span>
              <ArrowRight size={17} strokeWidth={2.4} />
            </a>
          </div>

          <p className="final-cta-caption">
            Direct consultation setup via Instagram DM • Response within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}
