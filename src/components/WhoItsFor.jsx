import React from 'react';
import { Check } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhoItsFor.css';

const criteria = [
  'Established Med Spas and Aesthetic Clinics.',
  'Approximately $50K–$150K in monthly revenue.',
  'An existing patient base and the capacity to invest in advertising.',
];

export default function WhoItsFor() {
  const [sectionRef, sectionRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper who-section" id="who-its-for">
      <div className="container">
        <div
          ref={sectionRef}
          className={`who-layout-wrapper reveal-init ${sectionRevealed ? 'reveal-active' : ''}`}
        >
          {/* Left Narrative Column */}
          <div className="who-lead-column">
            <span className="editorial-eyebrow">WHO IT'S FOR</span>
            <h2 className="who-heading">
              Is This the <span className="highlight-blue">Right Fit</span>?
            </h2>
            <p className="who-lead-desc">
              This service is designed for established Med Spas and Aesthetic Clinics ready to grow their booked consultations.
            </p>
          </div>

          {/* Right Clean Checkmark Column (No Numbered Cards, Elegant Burgundy Checks) */}
          <div className="who-checklist-column">
            {criteria.map((text, index) => (
              <div key={index} className="who-check-item">
                <div className="who-check-icon" aria-hidden="true">
                  <Check size={20} strokeWidth={2.6} />
                </div>
                <div className="who-check-text">{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
