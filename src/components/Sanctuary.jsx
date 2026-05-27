export default function Sanctuary() {
  return (
    <section className="sanctuary-section" id="sanctuary">
      <div className="search-sanctuary-container">
        <h2 className="search-title">Find Your Perfect Sanctuary</h2>
        
        <div className="search-grid">
          {/* Location */}
          <div className="search-field">
            <span className="field-label">
              📍 Location
            </span>
            <select defaultValue="">
              <option value="" disabled>Select Location</option>
              <option value="dubai-marina">Dubai Marina</option>
              <option value="palm-jumeirah">Palm Jumeirah</option>
              <option value="downtown-dubai">Downtown Dubai</option>
              <option value="business-bay">Business Bay</option>
              <option value="jumeirah-golf">Jumeirah Golf Estates</option>
              <option value="emirates-hills">Emirates Hills</option>
            </select>
          </div>

          {/* Type */}
          <div className="search-field">
            <span className="field-label">
              🏡 Type
            </span>
            <select defaultValue="">
              <option value="" disabled>Select Type</option>
              <option value="villa">Luxury Villa</option>
              <option value="apartment">Modern Apartment</option>
              <option value="penthouse">Premium Penthouse</option>
              <option value="mansion">Classic Mansion</option>
            </select>
          </div>

          {/* Budget */}
          <div className="search-field">
            <span className="field-label">
              💰 Budget
            </span>
            <select defaultValue="">
              <option value="" disabled>Select Range</option>
              <option value="3k-5k">$3,000 - $5,000</option>
              <option value="5k-8k">$5,000 - $8,000</option>
              <option value="8k-12k">$8,000 - $12,000</option>
              <option value="12k+">$12,000+</option>
            </select>
          </div>

          {/* Bedrooms */}
          <div className="search-field">
            <span className="field-label">
              🛌 Bedrooms
            </span>
            <select defaultValue="">
              <option value="" disabled>Any</option>
              <option value="any">Any</option>
              <option value="1-3">1-3 Beds</option>
              <option value="4-5">4-5 Beds</option>
              <option value="6+">6+ Beds</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <a href="#properties" className="btn btn-primary search-btn" style={{ textTransform: 'uppercase' }}>
            SEARCH PROPERTIES
          </a>
        </div>
      </div>
    </section>
  )
}
