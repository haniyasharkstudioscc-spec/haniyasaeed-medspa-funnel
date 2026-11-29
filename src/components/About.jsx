import React from 'react';
import { BRAND_INFO } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import myPicture from '../assets/my-pic.jpeg';
import './About.css';

export default function About() {
  const [sectionRef, isRevealed] = useScrollReveal(0.12);

  return (
    <section className="section-wrapper about-editorial-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className={`about-editorial-grid reveal-init ${isRevealed ? 'reveal-active' : ''}`}>
          {/* Column 1: Details & Introduction (First in DOM: Text first on Mobile, Left on Desktop) */}
          <div className="about-text-lead">
            <span className="editorial-eyebrow">ABOUT ME</span>
            <h2 className="about-name-title">{BRAND_INFO.name}</h2>
            <div className="about-role-subtitle">{BRAND_INFO.title}</div>

            <p className="about-bio-text">
              I combine treatment-specific Meta Ads with personalized AI follow-ups to turn more patient inquiries into booked appointments.
            </p>
          </div>

          {/* Column 2: Photograph (Second in DOM: Picture below on Mobile, Right on Desktop) */}
          <div className="about-portrait-wrapper">
            <div className="about-photo-frame">
              <img
                src={myPicture}
                alt="Haniya Saeed - Med Spa Marketing"
                className="about-actual-photo"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
