import React, { useState } from 'react';
import { UserX, Clock, ArrowDownRight, ZapOff } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './GapSection.css';

const gapPoints = [
  {
    watermark: 'MISSED',
    title: 'Missed Patient Inquiries',
    description: 'Potential patients reach out, but nobody responds in time.',
    icon: UserX,
    leakLabel: 'Inquiry Drop-off',
  },
  {
    watermark: 'DELAYED',
    title: 'Delayed Follow-Ups',
    description: 'Interested patients lose momentum while waiting for a response.',
    icon: Clock,
    leakLabel: 'Momentum Lost',
  },
  {
    watermark: 'UNCONVERTED',
    title: 'Unconverted Inquiries',
    description: 'Interested prospects never make it to a booked consultation.',
    icon: ArrowDownRight,
    leakLabel: 'Lost Opportunity',
  },
];

export default function GapSection() {
  const [headerRef, headerRevealed] = useScrollReveal();
  const [journeyRef, journeyRevealed] = useScrollReveal();
  const [hoveredPoint, setHoveredPoint] = useState(null);

  return (
    <section className="section-wrapper gap-experience-section" id="the-gap">
      {/* Ambient background glows */}
      <div className="gap-ambient-glow gap-glow-1" aria-hidden="true" />
      <div className="gap-ambient-glow gap-glow-2" aria-hidden="true" />

      <div className="container gap-container">
        {/* Section Header: Bold, Oversized Editorial Typography */}
        <div
          ref={headerRef}
          className={`gap-header reveal-init ${headerRevealed ? 'reveal-active' : ''}`}
        >
          <span className="gap-eyebrow">THE GAP</span>
          <h2 className="gap-headline">
            Getting Inquiries Is Only the <span className="gap-headline-highlight">First Step.</span>
          </h2>
          <p className="gap-supporting">
            Every missed opportunity creates a gap between patient interest and a booked appointment.
          </p>
        </div>

        {/* The Inquiry Gap Journey Experience */}
        <div
          ref={journeyRef}
          className={`gap-journey-wrapper reveal-init ${journeyRevealed ? 'reveal-active' : ''}`}
        >
          {/* Journey Track: Inquiry -> The Gap (Fractured) -> Booking */}
          <div className="gap-journey-banner" aria-hidden="true">
            <div className="gap-journey-point start-point">
              <span className="point-dot" />
              <span className="point-text">Patient Inquiry</span>
            </div>

            <div className="gap-broken-line-container">
              <div className="gap-broken-track" />
              <div className="gap-rupture-badge">
                <ZapOff size={13} strokeWidth={2.4} />
                <span>WHERE PATIENTS GET LOST</span>
              </div>
            </div>

            <div className="gap-journey-point end-point">
              <span className="point-dot" />
              <span className="point-text">Booked Appointment</span>
            </div>
          </div>

          {/* 3 Interruption Stations with Oversized Watermarks & Broken Journey Nodes */}
          <div className="gap-stations-grid">
            {gapPoints.map((point, index) => {
              const Icon = point.icon;
              const isHovered = hoveredPoint === index;

              return (
                <div
                  key={index}
                  className={`gap-station-node ${isHovered ? 'station-hovered' : ''}`}
                  onMouseEnter={() => setHoveredPoint(index)}
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  {/* Oversized Typographic Watermark (MISSED, DELAYED, UNCONVERTED) */}
                  <div className="gap-oversized-watermark" aria-hidden="true">
                    {point.watermark}
                  </div>

                  {/* Interruption Indicator & Leak Tag */}
                  <div className="gap-station-top">
                    <div className="gap-interruption-icon-box">
                      <Icon size={22} strokeWidth={2.2} />
                      <span className="gap-pulse-beacon" />
                    </div>
                    <span className="gap-leak-pill">{point.leakLabel}</span>
                  </div>

                  {/* Fractured Visual Divider */}
                  <div className="gap-fracture-divider" />

                  {/* Editorial Content */}
                  <h3 className="gap-station-title">{point.title}</h3>
                  <p className="gap-station-description">{point.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
