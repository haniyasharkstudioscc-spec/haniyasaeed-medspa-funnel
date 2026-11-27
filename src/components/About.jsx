import React from 'react';
import { BRAND_INFO } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import haniyaPortrait from '../assets/haniya-portrait.png';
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
          {/* Portrait Column with Actual Personal Photo */}
          <div className="about-portrait-wrapper">
            <div className="about-photo-frame">
              <img
                src={haniyaPortrait}
                alt="Haniya Saeed - Med Spa Marketing"
                className="about-actual-photo"
              />
            </div>
          </div>

          {/* Details & Introduction Column (Editorial Layout, No Card Box) */}
          <div className="about-text-lead">
            <span className="editorial-eyebrow">About Me</span>
            <h2 className="about-name-title">{BRAND_INFO.name}</h2>
            <div className="about-role-subtitle">{BRAND_INFO.title}</div>

            <p className="about-bio-quote">
              "I focus on combining treatment-specific Meta Ads with personalized AI-powered follow-up systems to help established Med Spas turn more patient inquiries into booked appointments."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
