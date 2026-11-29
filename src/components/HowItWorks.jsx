import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    title: 'Research',
    description: 'Understand the clinic and its treatments.',
    accentTheme: 'burgundy-theme'
  },
  {
    number: '02',
    title: 'Launch',
    description: 'Create and launch treatment-specific Meta Ads.',
    accentTheme: 'dusty-blue-theme'
  },
  {
    number: '03',
    title: 'Follow Up',
    description: 'Use personalized AI-powered follow-ups.',
    accentTheme: 'champagne-theme'
  },
  {
    number: '04',
    title: 'Track',
    description: 'Monitor inquiries and booked appointments.',
    accentTheme: 'pink-theme'
  },
];

export default function HowItWorks() {
  const [headerRef, headerRevealed] = useScrollReveal(0.12);
  const [timelineRef, timelineRevealed] = useScrollReveal(0.12);

  return (
    <section className="section-wrapper how-it-works-section" id="how-it-works">
      <div className="container">
        {/* Section Header with Prominent Dusty Blue Heading */}
        <div
          ref={headerRef}
          className={`section-header reveal-init ${headerRevealed ? 'reveal-active' : ''}`}
        >
          <span className="editorial-eyebrow">THE PROCESS</span>
          <h2 className="process-heading-prominent">
            From Patient Inquiry to <span className="highlight-process-blue">Booked Appointment</span>
          </h2>
          <p className="process-header-sub">
            A clear process connecting treatment-specific advertising with personalized patient follow-up.
          </p>
        </div>

        {/* Timeline Container: 1 Row on Desktop, Sequential Alternating Cards on Mobile */}
        <div
          ref={timelineRef}
          className={`process-timeline-container reveal-init ${timelineRevealed ? 'reveal-active' : ''}`}
        >
          {/* Desktop Connecting Track */}
          <div className="process-track-wrapper-desktop" aria-hidden="true">
            <div className="process-track-fill" />
          </div>

          <div className="process-timeline-grid">
            {/* Mobile Vertical Track Line */}
            <div className="process-track-wrapper-mobile" aria-hidden="true">
              <div className="process-track-fill-mobile" />
            </div>

            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`process-step-node ${step.accentTheme} reveal-init ${
                  timelineRevealed ? 'reveal-active' : ''
                }`}
                style={{ transitionDelay: `${index * 160 + 100}ms` }}
              >
                <div className="process-step-circle">
                  {step.number}
                </div>
                <div className="process-step-content">
                  <h3 className="process-step-title">
                    <span className="process-step-inline-num">{step.number} — </span>
                    {step.title}
                  </h3>
                  <p className="process-step-desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
