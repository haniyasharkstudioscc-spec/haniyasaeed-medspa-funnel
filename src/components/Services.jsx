import React from 'react';
import { Search, Megaphone, MessageSquare, BarChart3 } from 'lucide-react';
import TiltCard from './TiltCard';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

const services = [
  {
    title: 'Clinic & Competitor Research',
    icon: Search,
  },
  {
    title: 'Treatment-Specific Meta Ads',
    icon: Megaphone,
  },
  {
    title: 'Personalized Follow-Ups',
    icon: MessageSquare,
  },
  {
    title: 'Performance Tracking & Reporting',
    icon: BarChart3,
  },
];

export default function Services() {
  const [headerRef, headerRevealed] = useScrollReveal();
  const [gridRef, gridRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper services-section" id="services">
      <div className="container">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`section-header reveal-init ${headerRevealed ? 'reveal-active' : ''}`}
        >
          <span className="editorial-eyebrow">SERVICES</span>
          <h2>
            A Better System From{' '}
            <span className="highlight-burgundy">Inquiry</span> to{' '}
            <span className="highlight-blue">Booking</span>
          </h2>
        </div>

        {/* 4 Clean Editorial Burgundy Panels (No Descriptions, No Numbers) */}
        <div
          ref={gridRef}
          className={`services-editorial-grid reveal-init ${gridRevealed ? 'reveal-active' : ''}`}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <TiltCard key={index} maxTilt={3.5} scale={1.015}>
                <div className="service-editorial-item">
                  <div className="service-item-top">
                    <div className="service-item-icon-box" aria-hidden="true">
                      <Icon size={20} strokeWidth={2.2} />
                    </div>
                    <span className="service-item-accent" aria-hidden="true" />
                  </div>
                  <h3 className="service-editorial-title">{service.title}</h3>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
