import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { CALENDLY_URL } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './MiddleCTA.css';

export default function MiddleCTA() {
  const [sectionRef, isRevealed] = useScrollReveal(0.12);

  return (
    <section className="section-wrapper middle-cta-section" ref={sectionRef}>
      <div className="container">
        <div className={`middle-cta-banner reveal-init ${isRevealed ? 'reveal-active' : ''}`}>
          <div className="middle-cta-content">
            {/* Small label: "WORK WITH ME" */}
            <span className="middle-cta-kicker">WORK WITH ME</span>

            {/* Heading: "Let's Turn More Inquiries Into Booked Appointments." */}
            <h2 className="middle-cta-heading">
              Let's Turn More Inquiries Into Booked Appointments.
            </h2>

            {/* Supporting text: "Let's discuss how we can bring more booked consultations to your clinic." */}
            <p className="middle-cta-subtext">
              Let's discuss how we can bring more booked consultations to your clinic.
            </p>

            {/* ONLY ONE button: "Book Free Strategy Call" */}
            <div className="middle-cta-actions">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
