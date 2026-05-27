import { useState, useEffect } from 'react'

export default function Nav() {
  const [sticky, setSticky] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setSticky(true)
      } else {
        setSticky(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header className={`header ${sticky ? 'sticky' : ''}`}>
        <div className="header-container">
          {/* Logo */}
          <a href="#" className="logo">
            <img src="/piccs/Group.png" alt="M Logo" className="logo-icon-img" />
          </a>

          {/* Desktop Navigation */}
          <nav className="nav-menu">
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About Us</a>
            <a href="#properties" className="nav-link">Properties</a>
            <a href="#amenities" className="nav-link">Amenities</a>
            <a href="#blogs" className="nav-link">Blogs</a>
            <a href="#contact" className="nav-link">Contact Us</a>
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            <a href="#contact" className="btn btn-primary join-us-btn">
              Schedule A Call
            </a>
            <button 
              className="mobile-nav-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(6px, 6px)' : 'none' }}></span>
              <span style={{ opacity: mobileMenuOpen ? '0' : '1' }}></span>
              <span style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-list">
          <a href="#home" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>About Us</a>
          <a href="#properties" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Properties</a>
          <a href="#amenities" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Amenities</a>
          <a href="#blogs" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Blogs</a>
          <a href="#contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact Us</a>
          <a href="#contact" className="btn btn-primary mobile-cta-btn" onClick={() => setMobileMenuOpen(false)}>
            Schedule A Call
          </a>
        </nav>
      </div>
    </>
  )
}
