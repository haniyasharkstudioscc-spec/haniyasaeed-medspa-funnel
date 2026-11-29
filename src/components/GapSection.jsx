import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './GapSection.css';

const gapProblems = [
  {
    number: '01',
    title: 'Missed Patient Inquiries',
    detail: 'Prospective patients reach out after seeing an ad, but without instantaneous response systems, the inquiry quickly goes cold.'
  },
  {
    number: '02',
    title: 'Delayed Follow-Ups',
    detail: 'High-intent prospects lose interest and book with competing aesthetic clinics while waiting hours for a manual reply.'
  },
  {
    number: '03',
    title: 'Unconverted Inquiries',
    detail: 'Valuable paid ad traffic enters your funnel but leaks away because there is no persistent, personalized nurture sequence.'
  }
];

export default function GapSection() {
  const [sectionRef, isRevealed] = useScrollReveal(0.12);

  return (
    <section className="section-wrapper gap-editorial-section" id="the-gap" ref={sectionRef}>
      <div className="container">
        {/* Asymmetrical Editorial Header */}
        <div className={`gap-header-composition reveal-init ${isRevealed ? 'reveal-active' : ''}`}>
          <div className="gap-giant-badge" aria-hidden="true">
            THE GAP
          </div>
          <span className="gap-section-kicker">THE INQUIRY LEAK</span>
          <h2 className="gap-main-heading">
            Getting Inquiries Is Only the <span className="highlight-dusty-blue">First Step.</span>
          </h2>
        </div>

        {/* Sequential Problem Flow — Editorial Asymmetry */}
        <div className="gap-flow-layout">
          {gapProblems.map((problem, index) => (
            <div
              key={problem.number}
              className={`gap-editorial-card gap-card-${index + 1} reveal-init ${
                isRevealed ? 'reveal-active' : ''
              }`}
              style={{ transitionDelay: `${index * 160 + 100}ms` }}
            >
              <div className="gap-card-indicator">
                <span className="gap-card-number">{problem.number}</span>
                <div className="gap-card-hairline" aria-hidden="true" />
              </div>
              <div className="gap-card-body">
                <h3 className="gap-problem-heading">{problem.title}</h3>
                <p className="gap-problem-description">{problem.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
