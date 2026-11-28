import React from 'react';
import { Check } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhoItsFor.css';

const qualifications = [
  'Established Med Spas & Aesthetic Clinics',
  '$50K–$150K in Monthly Revenue',
  'Existing Patient Base & Advertising Budget',
];

export default function WhoItsFor() {
  const [sectionRef, sectionRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper who-editorial-section" id="who-its-for">
      <div className="container">
        <div
          ref={sectionRef}
          className={`who-split-container reveal-init ${sectionRevealed ? 'reveal-active' : ''}`}
        >
          {/* Left Text-Led Column */}
          <div className="who-editorial-lead">
            <span className="editorial-eyebrow">WHO IT'S FOR</span>
            <h2>
              Is This the <span className="highlight-blue">Right Fit</span>?
            </h2>
            <p>
              This service is designed for established Med Spas and Aesthetic Clinics ready to grow their booked consultations.
            </p>
          </div>

          {/* Right Clean Editorial Checklist (No lengthy paragraphs, no oversized cards) */}
          <div className="who-points-list">
            {qualifications.map((point, index) => (
              <div key={index} className="who-point-row">
                <div className="who-point-icon" aria-hidden="true">
                  <Check size={18} strokeWidth={2.6} />
                </div>
                <div className="who-point-content">
                  <h3 className="who-point-title">{point}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
