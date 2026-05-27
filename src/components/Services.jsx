const servicesData = [
  {
    icon: '/piccs/logo2_3.png',
    title: 'Modern Design & Architecture',
    desc: 'Sleek designs tailored for luxury living, built with state-of-the-art materials and structural elegance.'
  },
  {
    icon: '/piccs/logo2_2.png',
    title: 'Virtual Home Tour',
    desc: 'View and experience properties from the comfort of your home with our high-definition immersive virtual tours.'
  },
  {
    icon: '/piccs/logo2_1.png',
    title: 'Premium Locations',
    desc: 'Our properties are located in the most sought-after prime neighborhoods with excellent accessibility.'
  }
]

export default function Services() {
  return (
    <section className="services-section" id="amenities">
      <div className="section-header">
        <h2 className="section-title">More Than Homes. A Lifestyle.</h2>
        <p className="section-subtitle">
          Experience the difference with our comprehensive luxury services and custom amenities.
        </p>
      </div>

      <div className="services-grid">
        {servicesData.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon-container">
              <img src={item.icon} alt={item.title} className="service-icon-img" />
            </div>
            <h3 className="service-title">{item.title}</h3>
            <p className="service-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
