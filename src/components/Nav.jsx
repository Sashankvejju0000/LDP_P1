import React, { useState, useEffect } from 'react'

export default function Nav() {
  const [headerHidden, setHeaderHidden] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY <= 10) {
        setHeaderHidden(false)
      } else if (currentScrollY > lastScrollY) {
        setHeaderHidden(true)
      } else {
        setHeaderHidden(false)
      }
      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Header Navigation */}
      <header className={`header ${headerHidden ? 'header-hidden' : ''}`}>
        <div className="header-container">
          <a href="#" className="logo">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="17" cy="17" r="15" stroke="url(#logo-grad)" strokeWidth="3" fill="rgba(255, 255, 255, 0.03)" />
                <path d="M12 17L15 20L22 13" stroke="url(#logo-grad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <defs>
                  <linearGradient id="logo-grad" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ff3b70" />
                    <stop offset="100%" stopColor="#9e26fa" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="gradient-text" style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                FlowSaaS
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="nav-menu">
            <a href="#hero" className="nav-link">Home</a>
            <a href="#features" className="nav-link">Features</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#action" className="nav-link">Resources</a>
            <a href="#team" className="nav-link">About</a>
            <a href="#why-choose" className="nav-link">Contact</a>
          </nav>

          <div className="nav-actions">
            <a href="#pricing" className="btn btn-primary" style={{ padding: '0.5rem 1.4rem', fontSize: '0.85rem' }}>
              Start Free Trial
            </a>
            <button 
              className={`mobile-nav-toggle ${mobileMenuOpen ? 'active' : ''}`} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              style={{ display: 'flex' }}
            >
              <span style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(6px, 6px)' : 'none' }}></span>
              <span style={{ opacity: mobileMenuOpen ? '0' : '1' }}></span>
              <span style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Navigation */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-list">
          <a href="#hero" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#features" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#pricing" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <a href="#action" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Resources</a>
          <a href="#team" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#why-choose" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <a href="#pricing" className="btn btn-primary mobile-join-btn" style={{ padding: '0.65rem 2rem' }} onClick={() => setMobileMenuOpen(false)}>
            Start Free Trial
          </a>
        </nav>
      </div>
    </>
  )
}
