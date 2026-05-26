import React from 'react'
import { Check } from 'lucide-react'

export default function Team() {
  const benefits = [
    'Rapid deployment in minutes',
    'Affordable pricing for early-stage teams',
    'Scalable infrastructure that grows with you',
    'Built-in analytics and reporting'
  ]

  return (
    <section className="team-section" id="team">
      <div className="section-header">
        <h2 className="section-title">Built For Every Team</h2>
        <p className="section-subtitle">
          Experience the power of intelligent workflow automation
        </p>
      </div>

      <div className="team-container">
        {/* Checklist Focus Area (Left Side) */}
        <div className="team-content">
          <h3 className="team-eyebrow" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', background: 'linear-gradient(90deg, #ffb03a, #ff3b70)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
            Perfect for Growing Startups
          </h3>
          <p className="section-desc" style={{ color: '#9fa2b4', marginBottom: '2rem' }}>
            Track growth and automate reports so you can focus on building your product and scaling your business.
          </p>

          <ul className="benefit-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {benefits.map((benefit, idx) => (
              <li key={idx} className="benefit-item" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="benefit-check-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(255, 59, 112, 0.1)', border: '1px solid rgba(255, 59, 112, 0.2)' }}>
                  <Check size={12} style={{ color: '#ff3b70' }} />
                </span>
                <span style={{ fontSize: '0.95rem', fontWeight: 500, color: '#ffffff' }}>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CSS Illustration Area (Right Side) instead of missing image */}
        <div className="team-graphics-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '380px' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '440px', height: '320px' }}>
            
            {/* Card 1: Back/Left skewed card */}
            <div className="glass-card" style={{ position: 'absolute', left: '10px', top: '10px', width: '200px', padding: '1rem', transform: 'rotate(-5deg) scale(0.95)', zIndex: 1, border: '1px solid rgba(255, 255, 255, 0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
              <span style={{ fontSize: '0.65rem', color: '#9fa2b4', display: 'block', marginBottom: '0.4rem' }}>Sprint planning</span>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#ffffff', marginBottom: '0.5rem' }}>Update UI kit v1.0</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#9e26fa' }}></span>
                <span style={{ fontSize: '0.6rem', color: '#9fa2b4' }}>In Progress</span>
              </div>
            </div>

            {/* Card 2: Main foreground card */}
            <div className="glass-card" style={{ position: 'absolute', left: '80px', top: '70px', width: '280px', padding: '1.5rem', zIndex: 3, border: '1px solid rgba(255, 255, 255, 0.09)', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', background: 'rgba(255, 255, 255, 0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#ff3b70', fontWeight: 700, textTransform: 'uppercase' }}>Live Analytics</span>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }}></span>
              </div>
              <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                {/* SVG Progress Circle */}
                <div style={{ width: '64px', height: '64px', position: 'relative' }}>
                  <svg width="64" height="64" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
                    <circle cx="32" cy="32" r="26" fill="none" stroke="url(#card-progress-grad)" strokeWidth="5"
                      strokeDasharray="163.3" strokeDashoffset="40" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="card-progress-grad" x1="0" y1="0" x2="64" y2="64">
                        <stop offset="0%" stopColor="#ff3b70" />
                        <stop offset="100%" stopColor="#9e26fa" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800 }}>75%</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '1.15rem', fontWeight: 800 }}>$18,450</span>
                  <span style={{ fontSize: '0.7rem', color: '#9fa2b4' }}>Monthly net growth</span>
                </div>
              </div>
            </div>

            {/* Card 3: Back/Right card */}
            <div className="glass-card" style={{ position: 'absolute', right: '10px', bottom: '10px', width: '220px', padding: '1rem', transform: 'rotate(4deg) scale(0.95)', zIndex: 2, border: '1px solid rgba(255, 255, 255, 0.05)', boxShadow: '0 15px 30px rgba(0,0,0,0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2.5">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff' }}>System security</span>
                  <span style={{ fontSize: '0.6rem', color: '#06b6d4' }}>SOC2 Certified</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
