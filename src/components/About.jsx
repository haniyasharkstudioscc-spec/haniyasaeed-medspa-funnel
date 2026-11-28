import React from 'react';
import { BRAND_INFO } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import myPicture from '../assets/my-pic.jpeg';
import './About.css';

export default function About() {
  const [sectionRef, sectionRevealed] = useScrollReveal();

  return (
    <section className="section-wrapper about-editorial-section" id="about">
      <div className="container">
        <div
          ref={sectionRef}
          className={`about-editorial-grid reveal-init ${sectionRevealed ? 'reveal-active' : ''}`}
        >
          {/* Details & Introduction Column: First in DOM for mobile order:
              1. ABOUT ME label
              2. Haniya Saeed heading
              3. Med Spa Marketing title
              4. Short introduction
          */}
          <div className="about-text-lead">
            <span className="editorial-eyebrow">ABOUT ME</span>
            <h2 className="about-name-title">{BRAND_INFO.name}</h2>
            <div className="about-role-subtitle">{BRAND_INFO.title}</div>

            <p className="about-bio-text">
              "I combine treatment-specific Meta Ads with personalized AI follow-ups to turn more patient inquiries into booked appointments."
            </p>
          </div>

          {/* Photograph Column: Second in DOM (underneath text on mobile, on the right on desktop) */}
          <div className="about-portrait-wrapper">
            <div className="about-photo-frame">
              <img
                src={myPicture}
                alt="Haniya Saeed - Med Spa Marketing"
                className="about-actual-photo"
                loading="lazy"
              />
              <div className="about-photo-glare" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
