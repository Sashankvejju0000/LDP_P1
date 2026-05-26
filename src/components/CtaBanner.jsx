import React from 'react'

export default function CtaBanner() {
  return (
    <section className="cta-banner-section" style={{ padding: '80px 2rem 120px' }}>
      <div 
        className="glass-card" 
        style={{
          maxWidth: '1090px',
          margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(255, 59, 112, 0.08) 0%, rgba(158, 38, 250, 0.08) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          borderRadius: '30px',
          padding: '5rem 2rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Glow Spheres Inside Banner */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(255, 59, 112, 0.15) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(158, 38, 250, 0.15) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }}></div>

        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.2rem', color: '#ffffff', letterSpacing: '-0.02em' }}>
          Ready to supercharge your workflow?
        </h2>
        <p style={{ color: '#9fa2b4', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: '1.6' }}>
          Join thousands of high-performing teams using FlowSaaS to automate tasks, analyze metrics, and grow their businesses.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a href="#pricing" className="btn btn-primary" style={{ padding: '0.9rem 2.2rem', boxShadow: '0 4px 20px rgba(255, 59, 112, 0.4)' }}>
            Start Your Free Trial
          </a>
          <a href="#features" className="btn btn-outline" style={{ padding: '0.9rem 2.2rem' }}>
            Explore Features
          </a>
        </div>
      </div>
    </section>
  )
}
