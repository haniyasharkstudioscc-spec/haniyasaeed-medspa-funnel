import React, { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    title: 'Research',
    description: 'Understand the clinic and its treatments.',
  },
  {
    number: '02',
    title: 'Launch',
    description: 'Create and launch treatment-specific Meta Ads.',
  },
  {
    number: '03',
    title: 'Follow Up',
    description: 'Use personalized AI-powered follow-ups.',
  },
  {
    number: '04',
    title: 'Track',
    description: 'Monitor inquiries and booked appointments.',
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const [headerRef, headerRevealed] = useScrollReveal();
  const [timelineRef, timelineRevealed] = useScrollReveal();

  useEffect(() => {
    if (!timelineRevealed || isUserInteracting) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [timelineRevealed, isUserInteracting]);

  const handleStepSelect = (index) => {
    setIsUserInteracting(true);
    setActiveStep(index);
  };

  return (
    <section className="section-wrapper how-it-works-section" id="how-it-works">
      <div className="container">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`section-header reveal-init ${headerRevealed ? 'reveal-active' : ''}`}
        >
          <span className="editorial-eyebrow">THE PROCESS</span>
          <h2>From Patient Inquiry to Booked Appointment</h2>
          <p>
            A clear process connecting treatment-specific advertising with personalized patient follow-up.
          </p>
        </div>

        {/* Timeline Container: 1 Row on Desktop, Vertical on Mobile */}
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

            {steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <div
                  key={index}
                  className={`process-step-node ${isActive ? 'step-active' : ''}`}
                  onClick={() => handleStepSelect(index)}
                  onMouseEnter={() => handleStepSelect(index)}
                  onMouseLeave={() => setIsUserInteracting(false)}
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
