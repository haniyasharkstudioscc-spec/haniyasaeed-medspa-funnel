import React, { useState, useEffect } from 'react';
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
  const [activeStep, setActiveStep] = useState(0);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const [headerRef, headerRevealed] = useScrollReveal();
  const [timelineRef, timelineRevealed] = useScrollReveal();

  // Subtle automated progression across steps when revealed in viewport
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
        {/* Section Header with Standout Eyebrow Label */}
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

        {/* Connected Horizontal Timeline with Scroll Progress Animation */}
        <div
          ref={timelineRef}
          className={`process-timeline-container reveal-init ${timelineRevealed ? 'reveal-active' : ''}`}
        >
          {/* Desktop Animated Connecting Track */}
          <div className="process-track-wrapper-desktop" aria-hidden="true">
            <div className="process-track-fill" />
          </div>

          <div className="process-timeline-grid">
            {/* Mobile Animated Vertical Track */}
            <div className="process-track-wrapper-mobile" aria-hidden="true">
              <div className="process-track-fill-mobile" />
            </div>

            {steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <div
                  key={index}
                  className={`process-step-node reveal-delay-${index + 1} ${isActive ? 'step-active' : ''}`}
                  onClick={() => handleStepSelect(index)}
                  onMouseEnter={() => handleStepSelect(index)}
                  onMouseLeave={() => setIsUserInteracting(false)}
                >
                  <div className="process-step-circle">
                    {step.stepNumber}
                  </div>
                  <div className="process-step-content">
                    <h3 className="process-step-title">{step.title}</h3>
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
