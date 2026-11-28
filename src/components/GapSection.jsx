import React from 'react';
import { UserX, Clock, ArrowDownRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './GapSection.css';

const gapPoints = [
  {
    title: 'Missed Patient Inquiries',
    description: 'Potential patients reach out, but nobody responds in time.',
    icon: UserX,
  },
  {
    title: 'Delayed Follow-Ups',
    description: 'Interested patients lose momentum while waiting for a response.',
    icon: Clock,
  },
  {
    title: 'Unconverted Inquiries',
    description: 'Interested prospects never make it to a booked consultation.',
    icon: ArrowDownRight,
  },
];

export default function GapSection() {
  const [headerRef, headerRevealed] = useScrollReveal();
  const [contentRef, contentRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper gap-section" id="the-gap">
      <div className="container">
        {/* Section Header: Clean Editorial Typography */}
        <div
          ref={headerRef}
          className={`section-header reveal-init ${headerRevealed ? 'reveal-active' : ''}`}
        >
          <span className="editorial-eyebrow">THE GAP</span>
          <h2>
            Getting Inquiries Is Only the <span className="highlight-blue">First Step</span>
          </h2>
          <p>
            Every missed opportunity creates a gap between patient interest and a booked appointment.
          </p>
        </div>

        {/* Clean Editorial 3-Column Presentation (No Cards, No Numbering, No Clutter) */}
        <div
          ref={contentRef}
          className={`gap-editorial-grid reveal-init ${contentRevealed ? 'reveal-active' : ''}`}
        >
          {gapPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div key={index} className="gap-editorial-item">
                <div className="gap-item-icon-box" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <div className="gap-item-accent-line" />
                <h3 className="gap-item-title">{point.title}</h3>
                <p className="gap-item-desc">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
