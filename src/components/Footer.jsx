import React from 'react';
import { INSTAGRAM_DM_URL, LINKEDIN_URL, WHATSAPP_URL, BRAND_INFO } from '../constants/config';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          {/* Brand info */}
          <div className="footer-brand-block">
            <h3 className="footer-brand-title">{BRAND_INFO.name}</h3>
            <p className="footer-brand-subtitle">{BRAND_INFO.title}</p>
          </div>

          {/* Social Links: Instagram, LinkedIn, WhatsApp */}
          <div className="footer-social-wrapper">
            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Connect with Haniya Saeed on Instagram"
              title="Instagram"
            >
              <svg
                width="19"
                height="19"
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

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Connect with Haniya Saeed on LinkedIn"
              title="LinkedIn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span className="footer-social-label">LinkedIn</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Chat with Haniya Saeed on WhatsApp"
              title="WhatsApp"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span className="footer-social-label">WhatsApp</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="footer-copy">
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
