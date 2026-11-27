import React from 'react';
import { Check } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhoItsFor.css';

const qualifications = [
  {
    title: 'Established Med Spas and Aesthetic Clinics',
    description:
      'Verified physical clinic locations with registered medical practitioners and an active aesthetic treatment menu.',
  },
  {
    title: 'Approximately $50K–$150K in Monthly Revenue',
    description:
      'Proven clinic operations with steady patient flow and room to comfortably accommodate 10–15 new consultations monthly.',
  },
  {
    title: 'Existing Patient Base & Ad Investment Capacity',
    description:
      'Clinics with solid local reputation and the capacity to invest in dedicated treatment advertising and follow-up systems.',
  },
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
            <span className="editorial-eyebrow">Target Partnership</span>
            <h2>
              Is This the <span className="highlight-blue">Right Fit</span>?
            </h2>
            <p>
              This service is designed specifically for established Med Spas and Aesthetic Clinics that are ready to turn more patient inquiries into booked consultations.
            </p>
          </div>

          {/* Right Text-Led Editorial Points (Non-Card) */}
          <div className="who-points-list">
            {qualifications.map((item, index) => (
              <div key={index} className="who-point-row">
                <div className="who-point-icon">
                  <Check size={18} strokeWidth={2.4} />
                </div>
                <div className="who-point-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
