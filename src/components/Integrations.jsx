import React, { useRef, useState } from 'react'

const IntegrationCard = ({ name, tooltip, logoPath, children }) => {
  const cardRef = useRef(null)
  const [showTooltip, setShowTooltip] = useState(false)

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
      className="integration-card spotlight-card" 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      style={{ position: 'relative', cursor: 'pointer' }}
    >
      <div className="integration-icon-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        {children}
      </div>

      {/* Modern animated tooltip bubble */}
      {showTooltip && (
        <div style={{
          position: 'absolute',
          bottom: '115%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(15, 14, 26, 0.95)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(10px)',
          color: '#ffffff',
          padding: '8px 12px',
          borderRadius: '8px',
          fontSize: '0.75rem',
          fontWeight: 500,
          whiteSpace: 'normal',
          width: '200px',
          textAlign: 'center',
          pointerEvents: 'none',
          zIndex: 100,
          lineHeight: '1.4'
        }} className="tooltip-fade">
          <div style={{ fontWeight: 700, marginBottom: '2px', color: '#ff3b70' }}>{name}</div>
          {tooltip}
          {/* Tooltip Arrow */}
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '0',
            height: '0',
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: '6px solid rgba(15, 14, 26, 0.95)'
          }}></div>
        </div>
      )}
    </div>
  )
}

export default function Integrations() {
  const integrationsList = [
    {
      name: 'Gmail',
      tooltip: 'Sync emails, schedule updates, and import user tasks.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4Z" stroke="#ea4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 6L12 13L2 6" stroke="#ea4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      name: 'Slack',
      tooltip: 'Receive workflow and triggers updates live in target Slack groups.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.5 12c1.4 0 2.5-1.1 2.5-2.5S5.9 7 4.5 7 2 8.1 2 9.5 3.1 12 4.5 12zM9.5 12h5c1.4 0 2.5-1.1 2.5-2.5S15.9 7 14.5 7h-5C8.1 7 7 8.1 7 9.5S8.1 12 9.5 12z" fill="#36c5f0" />
          <path d="M19.5 12c-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5 2.5-1.1 2.5-2.5-1.1-2.5-2.5-2.5zM14.5 12h-5c-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5h5c1.4 0 2.5-1.1 2.5-2.5s-1.1-2.5-2.5-2.5z" fill="#2eb67d" />
          <path d="M12 4.5c0 1.4 1.1 2.5 2.5 2.5S17 5.9 17 4.5 15.9 2 14.5 2 12 3.1 12 4.5zM12 9.5v5c0 1.4 1.1 2.5 2.5 2.5S17 15.9 17 14.5v-5C17 8.1 15.9 7 14.5 7S12 8.1 12 9.5z" fill="#ecb22e" />
          <path d="M12 19.5c0-1.4-1.1-2.5-2.5-2.5S7 18.1 7 19.5 8.1 22 9.5 22s2.5-1.1 2.5-2.5zM12 14.5v-5C12 8.1 10.9 7 9.5 7S7 8.1 7 9.5v5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5z" fill="#e01e5a" />
        </svg>
      )
    },
    {
      name: 'Trello',
      tooltip: 'Map internal tasks, sync cards, and transfer operational schedules.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="#0079bf" />
          <rect x="6" y="6" width="4" height="11" rx="1" fill="#ffffff" />
          <rect x="14" y="6" width="4" height="7" rx="1" fill="#ffffff" />
        </svg>
      )
    },
    {
      name: 'Google Drive',
      tooltip: 'Access asset uploads and secure file backups automatically.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.1 17L14.9 7H19.9L14.1 17H9.1Z" fill="#ffbd2e" />
          <path d="M4 17L9.8 7H14.8L9 17H4Z" fill="#2585fe" />
          <path d="M1 17L4.1 12H19.9L23 17H1Z" fill="#10b981" />
        </svg>
      )
    },
    {
      name: 'Figma',
      tooltip: 'Pull design links directly into workspace boards and dashboard assets.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 5C8 6.66 6.66 8 5 8C3.34 8 2 6.66 2 5C2 3.34 3.34 2 5 2C6.66 2 8 3.34 8 5Z" fill="#f24e1e" />
          <path d="M8 11C8 12.66 6.66 14 5 14C3.34 14 2 12.66 2 11C2 9.34 3.34 8 5 8C6.66 8 8 9.34 8 11Z" fill="#a259ff" />
          <path d="M8 17C8 18.66 6.66 20 5 20C3.34 20 2 18.66 2 17C2 15.34 3.34 14 5 14H8V17Z" fill="#1abc9c" />
          <path d="M14 11C14 12.66 12.66 14 11 14H8V8H11C12.66 8 14 9.34 14 11Z" fill="#19bcfe" />
          <path d="M14 5C14 6.66 12.66 8 11 8H8V2H11C12.66 2 14 3.34 14 5Z" fill="#ff7262" />
        </svg>
      )
    },
    {
      name: 'Notion',
      tooltip: 'Synchronize reference manuals and operational databases seamlessly.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="#ffffff" strokeWidth="2" fill="rgba(255,255,255,0.03)" />
          <path d="M7 7H9.5V13.5L14.5 7H17V17H14.5V10.5L9.5 17H7V7Z" fill="#ffffff" />
        </svg>
      )
    },
    {
      name: 'Zoom',
      tooltip: 'Set meeting channels and launch instant call links inside workspace cards.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="6" fill="#2D8CFF" />
          <path d="M6 9H12C13.1 9 14 9.9 14 11V15C14 16.1 13.1 17 12 17H6C4.9 17 4 16.1 4 15V11C4 9.9 4.9 9 6 9Z" fill="white" />
          <path d="M16 11L19.2 8.6C19.7 8.2 20 8.5 20 9V15C20 15.5 19.7 15.8 19.2 15.4L16 13V11Z" fill="white" />
        </svg>
      )
    },
    {
      name: 'Dropbox',
      tooltip: 'Store and archive finished project documents inside deep cloud layers.',
      logo: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 4L12 8L6 12L0 8L6 4Z" fill="#0061ff" />
          <path d="M18 4L24 8L18 12L12 8L18 4Z" fill="#0061ff" />
          <path d="M6 12L12 16L6 20L0 16L6 12Z" fill="#0061ff" />
          <path d="M18 12L24 16L18 20L12 16L18 12Z" fill="#0061ff" />
          <path d="M12 16.5L18 20.5L12 24.5L6 20.5L12 16.5Z" fill="#0061ff" />
        </svg>
      )
    }
  ]

  return (
    <section className="integrations-section" id="integrations">
      <div className="section-header">
        <h2 className="section-title">Integrates With Your Favorite Tools</h2>
        <p className="section-subtitle">
          Establish sync channels and transfer workflow data across external tools in mere seconds.
        </p>
      </div>

      <div className="integrations-grid">
        {integrationsList.map((item, idx) => (
          <IntegrationCard 
            key={idx}
            name={item.name}
            tooltip={item.tooltip}
          >
            {item.logo}
          </IntegrationCard>
        ))}
      </div>
    </section>
  )
}
