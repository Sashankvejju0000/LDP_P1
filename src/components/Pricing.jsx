import React, { useState, useEffect, useRef } from 'react'
import { Check } from 'lucide-react'

// Hook/Component for numeric scroll animation
const AnimatedPrice = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    let start = displayValue
    let end = value
    if (start === end) return

    let duration = 250
    let startTime = null

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const current = Math.round(start + (end - start) * progress)
      setDisplayValue(current)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [value])

  return <span>{displayValue}</span>
}

const PricingCard = ({ name, tagline, price, period, features, isRecommended, ctaText }) => {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    cardRef.current.style.setProperty('--mouse-x', `${x}px`)
    cardRef.current.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div 
      ref={cardRef} 
      className={`pricing-card spotlight-card glass-card ${isRecommended ? 'recommended-plan' : ''}`}
      onMouseMove={handleMouseMove}
      style={{
        padding: '3rem 2.2rem',
        background: isRecommended ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.02)',
        border: isRecommended ? '1px solid rgba(158, 38, 250, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: isRecommended ? '0 15px 40px rgba(158, 38, 250, 0.08)' : '0 15px 30px rgba(0,0,0,0.2)',
        borderRadius: '24px'
      }}
    >
      {isRecommended && (
        <div className="pro-top-badge" style={{ background: 'var(--primary-grad)', boxShadow: '0 4px 15px rgba(255, 59, 112, 0.3)', width: '150px', height: '32px', top: '-16px' }}>
          <span className="pro-top-text" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Most Popular</span>
        </div>
      )}

      <h3 className="plan-name">{name}</h3>
      <p className="plan-tagline">{tagline}</p>
      
      <div className="plan-price-wrapper">
        <span className="price-currency">$</span>
        <span className="price-value">
          <AnimatedPrice value={price} />
        </span>
        <span className="price-period">/ {period}</span>
      </div>

      <ul className="plan-features">
        {features.map((feature, idx) => (
          <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)' }}>
              <Check size={12} style={{ color: '#10b981' }} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button className={`btn plan-cta-btn ${isRecommended ? 'btn-primary' : 'btn-outline'}`}>
        {ctaText}
      </button>
    </div>
  )
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)

  const prices = {
    monthly: { basic: 24, pro: 49 },
    yearly: { basic: 19, pro: 39 }
  }

  const basicFeatures = [
    'Up to 5 active projects',
    'Core task automation rules',
    '10GB secure cloud storage',
    'Standard email support',
    'Basic analytics dashboard'
  ]

  const proFeatures = [
    'Unlimited active projects',
    'Advanced automation (unlimited rules)',
    '100GB secure cloud storage',
    '24/7 Priority VIP support',
    'Team collaboration workspace',
    'Real-time metrics export'
  ]

  return (
    <section className="pricing-section" id="pricing">
      <div className="section-header">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <p className="section-subtitle">
          Choose the plan that fits your needs
        </p>
      </div>

      {/* Pricing Toggle Switches */}
      <div className="pricing-toggle-wrapper">
        <span className={`toggle-label ${!isYearly ? 'active' : ''}`} onClick={() => setIsYearly(false)} style={{ cursor: 'pointer' }}>
          Monthly
        </span>
        <button 
          className={`pricing-toggle-switch ${isYearly ? 'yearly' : ''}`} 
          onClick={() => setIsYearly(!isYearly)}
          aria-label="Toggle Billing Mode"
          style={{
            width: '60px',
            height: '32px',
            borderRadius: '30px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            position: 'relative',
            padding: 0,
            cursor: 'pointer'
          }}
        >
          <span style={{
            position: 'absolute',
            left: isYearly ? '32px' : '4px',
            top: '3px',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'var(--primary-grad)',
            transition: 'left 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '0 2px 10px rgba(255, 59, 112, 0.4)'
          }}></span>
        </button>
        <span className={`toggle-label ${isYearly ? 'active' : ''}`} onClick={() => setIsYearly(true)} style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Annual <span className="save-percent" style={{ fontSize: '0.8rem', background: 'rgba(50, 182, 14, 0.15)', color: '#32B60E', padding: '2px 8px', borderRadius: '20px', fontWeight: 700 }}>(Save 20%)</span>
        </span>
      </div>

      <div className="pricing-grid">
        <PricingCard 
          name="Basic Plan"
          tagline="Everything you need to kickstart task automation"
          price={isYearly ? prices.yearly.basic : prices.monthly.basic}
          period="month"
          features={basicFeatures}
          isRecommended={false}
          ctaText="Start Basic Trial"
        />

        <PricingCard 
          name="Pro Plan"
          tagline="For scaling organizations requiring robust analytics tools"
          price={isYearly ? prices.yearly.pro : prices.monthly.pro}
          period="month"
          features={proFeatures}
          isRecommended={true}
          ctaText="Start Pro Trial"
        />
      </div>
    </section>
  )
}
