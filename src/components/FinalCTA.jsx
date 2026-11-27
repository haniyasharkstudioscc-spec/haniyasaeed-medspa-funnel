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
          <h2 className="final-cta-heading">Ready to Get Started?</h2>
          <p className="final-cta-supporting">
            Let's turn more patient inquiries into booked appointments.
          </p>

          <div>
            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-cta-final"
              aria-label="Get Started via Instagram Direct Message"
            >
              <span>Get Started</span>
              <ArrowRight size={17} strokeWidth={2.4} />
            </a>
          </div>

          <p className="final-cta-caption">
            Direct connection via Instagram DM
          </p>
        </div>
      </div>
    </section>
  );
}
