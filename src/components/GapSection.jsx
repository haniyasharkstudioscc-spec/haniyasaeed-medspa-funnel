import React from 'react';
import { UserX, Clock, ArrowDownRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './GapSection.css';

const gapPoints = [
  {
    number: '01',
    title: 'Missed Patient Inquiries',
    description:
      'Inquiries arrive after hours and during in-clinic treatments when front desk staff are busy attending patients.',
    icon: UserX,
  },
  {
    number: '02',
    title: 'Delayed Follow-Ups',
    description:
      'Hours or days of delay cause eager aesthetic patients to continue searching and book consultations elsewhere.',
    icon: Clock,
  },
  {
    number: '03',
    title: 'Unconverted Inquiries',
    description:
      'Opportunities vanish without an immediate, personalized follow-up sequence that guides conversations to booked consultations.',
    icon: ArrowDownRight,
  },
];

export default function GapSection() {
  const [headerRef, headerRevealed] = useScrollReveal();
  const [flowRef, flowRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper gap-section" id="the-gap">
      <div className="container gap-editorial-container">
        {/* Section Header with Standout Eyebrow Label & Highlighted Words */}
        <div
          ref={headerRef}
          className={`section-header reveal-init ${headerRevealed ? 'reveal-active' : ''}`}
        >
          <span className="editorial-eyebrow">THE GAP</span>
          <h2>
            Getting <span className="highlight-burgundy">Inquiries</span> Is Only the{' '}
            <span className="highlight-blue">First Step</span>
          </h2>
          <p>
            Every patient inquiry is an opportunity. But without timely and personalized follow-up, potential bookings can be lost.
          </p>
        </div>

        {/* 3-Point Diagnostic Architecture Layout */}
        <div
          ref={flowRef}
          className={`gap-flow-layout reveal-init ${flowRevealed ? 'reveal-active' : ''}`}
        >
          {gapPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div key={index} className="gap-flow-item">
                <div className="gap-flow-indicator">
                  <span className="gap-flow-number">{point.number}</span>
                  <div className="gap-flow-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                </div>
                <h3 className="gap-flow-title">{point.title}</h3>
                <p className="gap-flow-desc">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
