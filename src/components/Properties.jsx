import { MapPin } from 'lucide-react'

const propertiesData = [
  {
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    price: 'Est. $6,500',
    tag: 'Properties For Rent',
    title: 'Elite Skyline Penthouse',
    location: 'Dubai Marina, Dubai',
    beds: '6 Beds',
    baths: '4 Baths',
    sqft: '3,500 Sq Ft'
  },
  {
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    price: 'Starting $4,500',
    tag: 'Properties For Rent',
    title: 'Al Jumeirah Mansion',
    location: 'Palm Jumeirah, Dubai',
    beds: '5 Beds',
    baths: '3 Baths',
    sqft: '2,900 Sq Ft'
  },
  {
    image: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=800&q=80',
    price: 'Est. $8,500',
    tag: 'Properties For Sale',
    title: 'Marina Heights Villa',
    location: 'Business Bay, Dubai',
    beds: '7 Beds',
    baths: '4 Baths',
    sqft: '4,200 Sq Ft'
  },
  {
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    price: 'Starting $3,900',
    tag: 'Properties For Sale',
    title: 'Jumeirah Luxury Estates',
    location: 'Jumeirah Golf Estates, Dubai',
    beds: '4 Beds',
    baths: '2 Baths',
    sqft: '2,100 Sq Ft'
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    price: 'Est. $5,200',
    tag: 'Properties For Rent',
    title: 'Business Park Apartments',
    location: 'DIFC, Dubai',
    beds: '4 Beds',
    baths: '3 Baths',
    sqft: '2,500 Sq Ft'
  },
  {
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    price: 'Starting $7,800',
    tag: 'Properties For Sale',
    title: 'The Royal Mansion',
    location: 'Emirates Hills, Dubai',
    beds: '6 Beds',
    baths: '4 Baths',
    sqft: '3,800 Sq Ft'
  }
]

export default function Properties() {
  return (
    <section className="properties-section" id="properties">
      <div className="section-header">
        <h2 className="section-title">Exceptional Properties</h2>
        <p className="section-subtitle">
          Explore our collection of handpicked premium properties designed to elevate your lifestyle.
        </p>
      </div>

      <div className="properties-grid">
        {propertiesData.map((item, index) => (
          <div className="property-card" key={index}>
            <div className="property-img-wrapper">
              <img src={item.image} alt={item.title} className="property-img" />
            </div>
            
            <div className="property-content">
              <h3 className="property-title">{item.title}</h3>
              
              <div className="property-location">
                <MapPin size={14} />
                <span>{item.location}</span>
              </div>
              
              <div className="property-specs-line">
                <span>{item.beds}</span>
                <span className="specs-divider">|</span>
                <span>{item.baths}</span>
                <span className="specs-divider">|</span>
                <span>{item.sqft}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
