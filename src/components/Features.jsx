import React, { useRef } from 'react'
import { Zap, BarChart3, Shield, Users, Cloud, Cpu } from 'lucide-react'

const FeatureCard = ({ icon: Icon, title, desc, iconColor }) => {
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
      className="feature-card spotlight-card" 
      onMouseMove={handleMouseMove}
    >
      <div className="feature-icon">
        <Icon size={24} style={{ color: iconColor }} className="feature-lucide-icon" />
      </div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-desc">{desc}</p>
    </div>
  )
}

export default function Features() {
  const featuresData = [
    {
      icon: Zap,
      title: 'Smart Automation',
      desc: 'Save hours every week with AI-driven task automation that learns from your workflow.',
      iconColor: '#ff3b70'
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      desc: 'Get instant insights with beautiful dashboards and customizable reports.',
      iconColor: '#9e26fa'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      desc: 'Bank-level encryption and compliance with SOC 2, GDPR, and HIPAA standards.',
      iconColor: '#3b82f6'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      desc: 'Work together seamlessly with real-time updates and integrated communication.',
      iconColor: '#06b6d4'
    },
    {
      icon: Cloud,
      title: 'Cloud-First Design',
      desc: 'Access your work anywhere, anytime with our reliable cloud infrastructure.',
      iconColor: '#ff5b26'
    },
    {
      icon: Cpu,
      title: 'Easy Integrations',
      desc: 'Connect with your favorite tools through our extensive integration library.',
      iconColor: '#10b981'
    }
  ]

  return (
    <section className="features-section" id="features">
      <div className="section-header">
        <h2 className="section-title">Powerful Features For Modern Teams</h2>
        <p className="section-subtitle">
          Everything you need to streamline your workflow and boost productivity
        </p>
      </div>

      <div className="features-grid">
        {featuresData.map((feat, idx) => (
          <FeatureCard 
            key={idx}
            icon={feat.icon}
            title={feat.title}
            desc={feat.desc}
            iconColor={feat.iconColor}
          />
        ))}
      </div>
    </section>
  )
}
