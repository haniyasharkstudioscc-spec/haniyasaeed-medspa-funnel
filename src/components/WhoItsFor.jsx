import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhoItsFor.css';

const criteria = [
  {
    index: '01',
    category: 'PRACTICE TYPE',
    title: 'Established Med Spas & Aesthetic Clinics',
    description: 'Reputable practices with specialized aesthetic treatments, experienced practitioners, and a drive to expand patient bookings.',
    tag: 'Established Clinics',
  },
  {
    index: '02',
    category: 'MONTHLY VOLUME',
    title: '$50K–$150K in Monthly Revenue',
    description: 'A proven operational baseline with the infrastructure ready to absorb high-value consultation demand every single week.',
    tag: 'Proven Revenue',
  },
  {
    index: '03',
    category: 'GROWTH READINESS',
    title: 'Existing Patient Base & Capacity to Invest',
    description: 'An active client roster and dedicated budget committed to building an automated, high-converting patient acquisition system.',
    tag: 'Scalable Systems',
  },
];

export default function WhoItsFor() {
  const [sectionRef, sectionRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper who-editorial-section" id="who-its-for">
      <div className="container">
        <div
          ref={sectionRef}
          className={`who-wrapper reveal-init ${sectionRevealed ? 'reveal-active' : ''}`}
        >
          {/* Section Header */}
          <div className="who-header">
            <span className="editorial-eyebrow">WHO IT'S FOR</span>
            <h2 className="who-heading">
              Is This the <span className="highlight-blue">Right Fit</span>?
            </h2>
            <p className="who-lead-text">
              This service is designed for established Med Spas and Aesthetic Clinics ready to grow their booked consultations.
            </p>
          </div>

          {/* 3-Panel Editorial Architecture (No repetitive checkmarks or boxed cards) */}
          <div className="who-triptych-grid">
            {criteria.map((item) => (
              <div key={item.index} className="who-pillar-item">
                <div className="who-pillar-top">
                  <span className="who-pillar-number">{item.index}</span>
                  <span className="who-pillar-category">{item.category}</span>
                </div>
                <div className="who-pillar-divider" />
                <h3 className="who-pillar-title">{item.title}</h3>
                <p className="who-pillar-desc">{item.description}</p>
                <div className="who-pillar-footer">
                  <span className="who-pillar-tag">{item.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
