import React from 'react'
import { Linkedin, Facebook, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Info Left */}
        <div className="footer-info">
          <a href="#" className="logo footer-logo" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', height: '55px', textDecoration: 'none' }}>
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="17" cy="17" r="15" stroke="url(#footer-logo-grad)" strokeWidth="3" fill="rgba(255, 255, 255, 0.03)" />
              <path d="M12 17L15 20L22 13" stroke="url(#footer-logo-grad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="footer-logo-grad" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ff3b70" />
                  <stop offset="100%" stopColor="#9e26fa" />
                </linearGradient>
              </defs>
            </svg>
            <span className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              FlowSaaS
            </span>
          </a>
          <p className="footer-tagline" style={{ fontSize: '0.85rem', color: '#9fa2b4', lineHeight: '1.4', marginTop: '-10px' }}>
            "Empowering teams to automate, analyze, and grow smarter."
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="footer-nav">
          <h4 className="footer-heading">Quick Navigation</h4>
          <ul className="footer-links">
            <li><a href="#hero">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Platform</a></li>
            <li><a href="#why-choose">Contact us</a></li>
          </ul>
        </div>

        {/* Quick Contact Socials */}
        <div className="footer-contact">
          <h4 className="footer-heading">Quick Contact</h4>
          <div className="social-icons">
            <a href="#" aria-label="LinkedIn" className="social-icon-btn">
              <Linkedin size={18} />
            </a>
            <a href="#" aria-label="Facebook" className="social-icon-btn">
              <Facebook size={18} />
            </a>
            <a href="#" aria-label="Instagram" className="social-icon-btn">
              <Instagram size={18} />
            </a>
            <a href="#" aria-label="YouTube" className="social-icon-btn">
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p style={{ fontSize: '0.8rem', color: '#64687d' }}>
          &copy; {new Date().getFullYear()} FlowSaaS. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
