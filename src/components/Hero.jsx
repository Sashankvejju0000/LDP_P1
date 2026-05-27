export default function Hero() {
  return (
    <section 
      className="hero-section" 
      id="home" 
      style={{ backgroundImage: `url('/piccs/background_h.png')` }}
    >
      <div className="hero-overlay"></div>
      
      <div className="hero-container">
        <h1 className="hero-title">
          Find Your Dream Property — Designed For Modern Living
        </h1>
        
        <p className="hero-subtitle">
          Discover exclusive properties designed with modern luxury, comfort, and state-of-the-art amenities.
        </p>
        
        <div className="hero-ctas">
          <a href="#properties" className="btn btn-primary">
            Properties For Rent
          </a>
          <a href="#properties" className="btn btn-outline-white">
            Properties For Sale
          </a>
        </div>
      </div>
    </section>
  )
}
