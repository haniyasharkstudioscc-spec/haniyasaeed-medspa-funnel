import React from 'react';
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
              Designed specifically for established Med Spas and Aesthetic Clinics ready to scale booked consultations.
            </p>
          </div>

          {/* Right Clean Editorial Typography Column (No Checkmarks, No Numbers, No Cards) */}
          <div className="who-editorial-column">
            {criteria.map((text, index) => (
              <div key={index} className="who-editorial-row">
                <span className="who-row-bullet" aria-hidden="true" />
                <p className="who-row-text">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
