import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhatQualifiedMeans.css';

const qualificationCriteria = [
  {
    number: '01',
    title: 'Treatment Booked',
    description: 'The patient is booked for a specific treatment.'
  },
  {
    number: '02',
    title: 'Within Service Area',
    description: "The patient is located within the clinic's service area."
  },
  {
    number: '03',
    title: 'Consultation Attended',
    description: 'The patient shows up for the consultation.'
  }
];

export default function WhatQualifiedMeans() {
  return (
    <section className="section-wrapper qualification-section" id="qualification">
      <div className="container">
        {/* Section Header */}
        <div className="qualification-header">
          <span className="qualification-kicker">APPOINTMENT QUALIFICATION</span>
          <h2 className="qualification-heading">
            What Makes an Appointment <span className="highlight-qual-blue">Qualified?</span>
          </h2>
          <p className="qualification-subtext">
            Not every inquiry counts as a qualified appointment. Here's what qualifies:
          </p>
        </div>

        {/* 3 Distinct Criteria — Clean, Scannable Layout */}
        <div className="qualification-grid">
          {qualificationCriteria.map((criterion) => (
            <div key={criterion.number} className="qualification-item">
              <div className="qualification-marker">
                <span className="qualification-number">{criterion.number}</span>
                <span className="qualification-line" aria-hidden="true" />
              </div>

              <div className="qualification-body">
                <h3 className="qualification-item-title">{criterion.title}</h3>
                <p className="qualification-item-desc">{criterion.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
