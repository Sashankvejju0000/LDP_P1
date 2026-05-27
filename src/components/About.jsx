import { ArrowRight } from 'lucide-react'

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        
        {/* Left Side: Overlapping Images */}
        <div className="about-visual-panel">
          <img 
            src="/piccs/img2_1.png" 
            alt="Luxury modern house design" 
            className="about-img-main" 
          />
          <img 
            src="/piccs/img2_2.jpg" 
            alt="Overlooking city view skyline" 
            className="about-img-overlap" 
          />
        </div>
        
        {/* Right Side: Content Narrative */}
        <div className="about-content-panel">
          <h2 className="about-title">
            Over A Decade Of Redefining Luxury Living.
          </h2>
          
          <p className="about-desc">
            <span className="about-story-label">Our Story: </span>
            Pioneers of luxury living, delivering modern architecture and unmatched comfort. We connect you with premier properties that redefine modern elegance. With over 10 years of market leadership, we create lifestyles, not just build houses.
          </p>
          
          <div className="about-features">
            {/* New Projects */}
            <div className="about-feat-item">
              <div className="about-feat-icon-container">
                <img src="/piccs/logo2_3.png" alt="New Projects" className="about-feat-icon" />
              </div>
              <span className="about-feat-label">New Projects</span>
            </div>

            {/* Ready to Move */}
            <div className="about-feat-item">
              <div className="about-feat-icon-container">
                <img src="/piccs/logo2_2.png" alt="Ready to Move" className="about-feat-icon" />
              </div>
              <span className="about-feat-label">Ready to Move</span>
            </div>

            {/* Affordable Housing */}
            <div className="about-feat-item">
              <div className="about-feat-icon-container">
                <img src="/piccs/logo2_1.png" alt="Affordable Housing" className="about-feat-icon" />
              </div>
              <span className="about-feat-label">Affordable Housing</span>
            </div>
          </div>
          
          <a href="#properties" className="about-readmore">
            READ MORE <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  )
}
