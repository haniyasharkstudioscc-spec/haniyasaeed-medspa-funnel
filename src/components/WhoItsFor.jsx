import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhoItsFor.css';

const qualifyingPoints = [
  {
    title: 'Established Med Spas & Aesthetic Clinics',
    description: 'Premier clinics looking to consistently fill consultation calendars with high-ticket aesthetic patients.'
  },
  {
    title: 'Approximately $50K–$150K in Monthly Revenue',
    description: 'A proven operating baseline with established treatment providers and clinic infrastructure.'
  },
  {
    title: 'An Existing Patient Base and the Capacity to Invest in Advertising',
    description: 'Active client history and the dedicated capacity to invest in high-performing Meta acquisition funnels.'
  }
];

export default function WhoItsFor() {
  const [sectionRef, isRevealed] = useScrollReveal(0.12);

  return (
    <section className="section-wrapper who-section" id="who-its-for" ref={sectionRef}>
      <div className="container">
        {/* Section Header */}
        <div className={`who-header-center reveal-init ${isRevealed ? 'reveal-active' : ''}`}>
          <h2 className="who-heading">
            Is This the <span className="highlight-who-dusty">Right Fit?</span>
          </h2>
          <p className="who-header-sub">
            This service is designed for established med spas and aesthetic clinics ready to attract more patients and turn inquiries into booked consultations.
          </p>
        </div>

        {/* Clean, Light Editorial Checklist with Subtle Small Dots */}
        <div className="who-list-container">
          {qualifyingPoints.map((point, index) => (
            <div
              key={point.title}
              className={`who-list-item reveal-init ${
                isRevealed ? 'reveal-active' : ''
              }`}
              style={{ transitionDelay: `${index * 130 + 80}ms` }}
            >
              {/* Subtle Small Accent Dot */}
              <span className="who-dot" aria-hidden="true" />

              <div className="who-item-body">
                <h3 className="who-item-title">{point.title}</h3>
                <p className="who-item-desc">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
