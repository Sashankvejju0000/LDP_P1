import { Facebook, Instagram, Twitter, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        
        {/* Footer Brand Info */}
        <div className="footer-brand">
          <img src="/piccs/logo6_1.png" alt="M Logo" className="footer-logo-img" />
          <p className="footer-desc">
            Pioneers of luxury living, delivering modern architecture and unmatched comfort. We connect you with premier properties that redefine modern elegance.
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="footer-nav-section">
          <h4 className="footer-title">Quick Navigation</h4>
          <div className="footer-links-grid">
            <a href="#home" className="footer-link">Home</a>
            <a href="#properties" className="footer-link">Properties</a>
            <a href="#about" className="footer-link">About Us</a>
            <a href="#blogs" className="footer-link">Blogs</a>
            <a href="#amenities" className="footer-link">Services</a>
            <a href="#contact" className="footer-link">Contact Us</a>
          </div>
        </div>

        {/* Footer Contacts */}
        <div className="footer-contact">
          <h4 className="footer-title">Quick Contact</h4>
          <div className="social-links">
            <a href="#" aria-label="Facebook" className="social-icon">
              <Facebook size={18} />
            </a>
            <a href="#" aria-label="Instagram" className="social-icon">
              <Instagram size={18} />
            </a>
            <a href="#" aria-label="Twitter" className="social-icon">
              <Twitter size={18} />
            </a>
            <a href="#" aria-label="Website" className="social-icon">
              <Globe size={18} />
            </a>
          </div>
        </div>

      </div>

      {/* Footer Bottom copyright */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MARQUS. All rights reserved.</p>
      </div>
    </footer>
  )
}
