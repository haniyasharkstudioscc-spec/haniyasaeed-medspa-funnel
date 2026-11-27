import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HowItWorks.css';

const steps = [
  {
    stepNumber: '1',
    title: 'Research',
    description: 'Understand the clinic and its treatments.',
  },
  {
    stepNumber: '2',
    title: 'Launch',
    description: 'Create and launch treatment-specific Meta Ads.',
  },
  {
    stepNumber: '3',
    title: 'Follow Up',
    description: 'Use personalized AI-powered follow-ups.',
  },
  {
    stepNumber: '4',
    title: 'Track',
    description: 'Monitor inquiries and booked appointments.',
  },
];

export default function HowItWorks() {
  const [headerRef, headerRevealed] = useScrollReveal();
  const [timelineRef, timelineRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper how-it-works-section" id="how-it-works">
      <div className="container">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`section-header reveal-init ${headerRevealed ? 'reveal-active' : ''}`}
        >
          <span className="editorial-eyebrow">The Process</span>
          <h2>From Patient Inquiry to Booked Appointment</h2>
          <p>
            A clear process connecting treatment-specific advertising with personalized patient follow-up.
          </p>
        </div>

        {/* Connected Horizontal Timeline (1, 2, 3, 4) */}
        <div
          ref={timelineRef}
          className={`process-timeline-container reveal-init ${timelineRevealed ? 'reveal-active' : ''}`}
        >
          <div className="process-track-line" aria-hidden="true" />
          <div className="process-timeline-grid">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`process-step-node reveal-delay-${index + 1}`}
              >
                <div className="process-step-circle">
                  {step.stepNumber}
                </div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
