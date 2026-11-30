import React from 'react';
import './WhoItsFor.css';

const qualifyingPoints = [
  'Established Med Spas & Aesthetic Clinics',
  'Approximately $50K–$150K in Monthly Revenue',
  'Existing Patient Base & Capacity to Invest in Marketing'
];

export default function WhoItsFor() {
  return (
    <section className="section-wrapper who-section" id="who-its-for">
      <div className="container">
        {/* Section Header: Exact Heading "Who This Is For" */}
        <div className="who-header-center">
          <h2 className="who-heading">Who This Is For</h2>
        </div>

        {/* Clean, Minimal Checklist with Subtle Small Dots — No Descriptions */}
        <div className="who-list-container">
          {qualifyingPoints.map((point) => (
            <div key={point} className="who-list-item">
              <span className="who-dot" aria-hidden="true" />
              <span className="who-item-title">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
