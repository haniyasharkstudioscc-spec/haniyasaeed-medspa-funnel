import React from 'react';
import { INSTAGRAM_PROFILE_URL, BRAND_INFO } from '../constants/config';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          {/* Brand Identity */}
          <div className="footer-brand-block">
            <h3 className="footer-brand-title">{BRAND_INFO.name}</h3>
            <p className="footer-brand-subtitle">{BRAND_INFO.title}</p>
          </div>

          {/* Single Social Link: Instagram */}
          <div className="footer-social-wrapper">
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Follow Haniya Saeed on Instagram"
              title="Instagram"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span className="footer-social-label">Instagram</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="footer-copy-block">
            <p className="footer-copyright">
              © {currentYear} {BRAND_INFO.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
