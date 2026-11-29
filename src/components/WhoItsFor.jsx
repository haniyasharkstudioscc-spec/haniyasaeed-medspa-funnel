import React from 'react';
import { Check } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhoItsFor.css';

const qualifyingPoints = [
  {
    tag: 'PRACTICE TYPE',
    title: 'Established Med Spas & Aesthetic Clinics',
    description: 'Premier clinics looking to consistently fill consultation calendars with high-ticket aesthetic patients.'
  },
  {
    tag: 'REVENUE BENCHMARK',
    title: 'Approximately $50K–$150K Monthly Revenue',
    description: 'A proven operating baseline with established treatment providers and clinic infrastructure.'
  },
  {
    tag: 'GROWTH FOUNDATION',
    title: 'Existing Patient Base & Advertising Budget',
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
          <span className="editorial-eyebrow">TARGET PARTNERSHIP</span>
          <h2 className="who-heading">
            Is This the <span className="highlight-who-dusty">Right Fit?</span>
          </h2>
          <p className="who-header-sub">
            This boutique service is structured exclusively for clinics positioned for rapid, predictable expansion.
          </p>
        </div>

        {/* Clean Checklist-Style Layout with Subtle Checkmarks */}
        <div className="who-checklist-container">
          {qualifyingPoints.map((point, index) => (
            <div
              key={point.tag}
              className={`who-checklist-row reveal-init ${
                isRevealed ? 'reveal-active' : ''
              }`}
              style={{ transitionDelay: `${index * 150 + 100}ms` }}
            >
              {/* Subtle Checkmark Badge */}
              <div className="who-check-badge" aria-hidden="true">
                <Check size={18} strokeWidth={2.8} />
              </div>

              {/* Checklist Content */}
              <div className="who-check-content">
                <span className="who-check-tag">{point.tag}</span>
                <h3 className="who-check-headline">{point.title}</h3>
                <p className="who-check-desc">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
