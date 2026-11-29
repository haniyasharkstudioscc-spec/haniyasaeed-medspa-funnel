import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './GapSection.css';

const gapPoints = [
  'Missed Patient Inquiries',
  'Delayed Follow-Ups',
  'Unconverted Inquiries',
];

export default function GapSection() {
  const [sectionRef, sectionRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper gap-editorial-section" id="the-gap">
      <div className="container">
        <div
          ref={sectionRef}
          className={`gap-asymmetric-layout reveal-init ${sectionRevealed ? 'reveal-active' : ''}`}
        >
          {/* Left Anchor Column: Authoritative Editorial Heading */}
          <div className="gap-anchor-column">
            <span className="editorial-eyebrow">THE GAP</span>
            <h2 className="gap-editorial-heading">
              Getting Inquiries Is Only the <span className="highlight-blue">First Step.</span>
            </h2>
            <div className="gap-anchor-accent-line" aria-hidden="true" />
          </div>

          {/* Right Stepped Editorial Column: Asymmetrical Typography Sequence */}
          <div className="gap-sequence-column">
            {gapPoints.map((title, index) => (
              <div key={index} className={`gap-sequence-item gap-step-${index + 1}`}>
                <div className="gap-item-line" aria-hidden="true" />
                <div className="gap-item-content">
                  <h3 className="gap-problem-title">{title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
