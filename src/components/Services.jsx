import React from 'react';
import { Search, Megaphone, Bot, BarChart3 } from 'lucide-react';
import TiltCard from './TiltCard';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

const services = [
  {
    title: 'Clinic & Competitor Research',
    description:
      'Research the clinic, its treatments, local market and competitors to identify relevant advertising opportunities.',
    icon: Search,
    theme: 'card-theme-burgundy',
  },
  {
    title: 'Treatment-Specific Meta Ads',
    description:
      'Create and launch targeted Meta Ads built around the clinic’s treatments and offers.',
    icon: Megaphone,
    theme: 'card-theme-burgundy',
  },
  {
    title: 'Personalized AI Follow-Ups',
    description:
      'Use personalized AI-powered follow-ups to respond to patient inquiries and move conversations towards bookings.',
    icon: Bot,
    theme: 'card-theme-blue-accent', // Beautiful blue-accent feature card!
  },
  {
    title: 'Performance Tracking & Reporting',
    description:
      'Track campaign performance and provide weekly reports on inquiries and booked appointments.',
    icon: BarChart3,
    theme: 'card-theme-burgundy',
  },
];

export default function Services() {
  const [headerRef, headerRevealed] = useScrollReveal();
  const [gridRef, gridRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper services-section" id="services">
      <div className="container">
        {/* Section Header with Standout Eyebrow Label & Highlighted Words */}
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
          <p>
            Combining targeted advertising with personalized follow-ups to move more patient inquiries towards booked appointments.
          </p>
        </div>

        {/* 4 Equal-Size Cards Grid with Signature Blue Accent Card */}
        <div
          ref={gridRef}
          className={`services-grid-balanced reveal-init ${gridRevealed ? 'reveal-active' : ''}`}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <TiltCard key={index} maxTilt={4} scale={1.015}>
                <div className={`service-card-balanced ${service.theme}`}>
                  <div className="service-card-header">
                    <div className="service-icon-box">
                      <Icon size={22} strokeWidth={2.2} />
                    </div>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
