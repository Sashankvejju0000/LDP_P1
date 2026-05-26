import React, { useState, useRef } from 'react'

const ShowroomCard = ({ step, title, desc, isActive, onClick, onMouseEnter }) => {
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
      className={`action-step-card spotlight-card ${isActive ? 'active' : ''}`} 
      onMouseMove={handleMouseMove}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      style={{ cursor: 'pointer' }}
    >
      <div className="step-number">{step}</div>
      <div className="step-text">
        <div className="step-card-title">{title}</div>
        <div className="step-card-desc">{desc}</div>
      </div>
    </div>
  )
}

export default function Showroom() {
  const [activeStep, setActiveStep] = useState(1)

  return (
    <section className="action-section" id="action">
      <div className="section-header">
        <h2 className="section-title">See It In Action</h2>
        <p className="section-subtitle">
          Experience the power of intelligent workflow automation
        </p>
      </div>

      <div className="action-container">
        {/* Left Side: Dynamic Browser Showroom Mockup */}
        <div className="action-visual-wrapper" style={{ minHeight: '380px', display: 'flex', alignItems: 'stretch' }}>
          <div className="glass-card" style={{ width: '100%', padding: '1.5rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', minHeight: '380px', border: '1px solid rgba(255, 255, 255, 0.08)', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)' }}>
            
            {/* Mockup Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', marginBottom: '1.2rem' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }}></span>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }}></span>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }}></span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64687d', fontWeight: 600 }}>
                {activeStep === 1 && 'Dashboard View'}
                {activeStep === 2 && 'Automation Flow'}
                {activeStep === 3 && 'Collaboration Hub'}
              </div>
              <div style={{ width: '38px' }}></div>
            </div>

            {/* Mockup Body Content - Updates Dynamically based on activeStep */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              
              {activeStep === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="showroom-fade">
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem' }}>
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '0.8rem', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.65rem', color: '#9fa2b4' }}>MRR Growth</span>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ff3b70' }}>+24.5%</div>
                    </div>
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '0.8rem', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.65rem', color: '#9fa2b4' }}>Tasks Solved</span>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#9e26fa' }}>1,842</div>
                    </div>
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '0.8rem', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.65rem', color: '#9fa2b4' }}>Optimized Time</span>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#06b6d4' }}>48h / wk</div>
                    </div>
                  </div>
                  
                  {/* Visual Chart Graphic */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '10px', padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#64687d' }}>
                      <span>System Efficiency</span>
                      <span style={{ color: '#10b981' }}>Optimal</span>
                    </div>
                    <div style={{ height: '70px', display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                      {[25, 40, 35, 60, 48, 80, 65, 90, 75, 95].map((h, i) => (
                        <div key={i} style={{ flex: 1, height: `${h}%`, background: 'linear-gradient(to top, rgba(158, 38, 250, 0.2), rgba(255, 59, 112, 0.8))', borderRadius: '3px 3px 0 0' }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }} className="showroom-fade">
                  {/* Flow Node 1 */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '0.6rem 1.2rem', width: '80%', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5b26', boxShadow: '0 0 6px #ff5b26' }}></span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Trigger: Customer pays invoice</span>
                  </div>
                  
                  {/* Arrow Connect 1 */}
                  <div style={{ height: '20px', width: '2px', background: 'linear-gradient(to bottom, #ff5b26, #9e26fa)' }}></div>
                  
                  {/* Flow Node 2 */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '0.6rem 1.2rem', width: '80%', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#9e26fa', boxShadow: '0 0 6px #9e26fa' }}></span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>AI Action: Extract receipt & update CRM</span>
                  </div>
                  
                  {/* Arrow Connect 2 */}
                  <div style={{ height: '20px', width: '2px', background: 'linear-gradient(to bottom, #9e26fa, #10b981)' }}></div>
                  
                  {/* Flow Node 3 */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '0.6rem 1.2rem', width: '80%', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }}></span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Action: Send Slack alert & archive file</span>
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '1rem' }} className="showroom-fade">
                  {/* Active Team list */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', color: '#64687d', fontWeight: 600 }}>Online Members</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.02)', padding: '0.4rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#ff3b70', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700 }}>AM</div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.65rem', fontWeight: 600 }}>Alex M.</span>
                        <span style={{ fontSize: '0.55rem', color: '#10b981' }}>Active now</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.02)', padding: '0.4rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#06b6d4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700 }}>SK</div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.65rem', fontWeight: 600 }}>Sarah K.</span>
                        <span style={{ fontSize: '0.55rem', color: '#10b981' }}>Editing tasks</span>
                      </div>
                    </div>
                  </div>

                  {/* Task list board */}
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '12px', padding: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 600 }}>Active Project Board</span>
                      <span style={{ fontSize: '0.6rem', color: '#9e26fa', background: 'rgba(158, 38, 250, 0.1)', padding: '0.1rem 0.4rem', borderRadius: '4px', fontWeight: 700 }}>V2 Dev</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.04)', padding: '0.5rem', borderRadius: '8px', fontSize: '0.65rem' }}>
                        <div style={{ fontWeight: 600, marginBottom: '2px' }}>Verify SSO login logs</div>
                        <span style={{ color: '#ff3b70', fontSize: '0.55rem' }}>High Priority</span>
                      </div>
                      <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.04)', padding: '0.5rem', borderRadius: '8px', fontSize: '0.65rem' }}>
                        <div style={{ fontWeight: 600, marginBottom: '2px' }}>Integrate Stripe endpoint</div>
                        <span style={{ color: '#06b6d4', fontSize: '0.55rem' }}>In Progress</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Right Side: Feature Steps list */}
        <div className="action-steps-list">
          <ShowroomCard 
            step={1}
            title="Intuitive Dashboard"
            desc="Monitor all your key metrics in one beautiful, customizable interface."
            isActive={activeStep === 1}
            onClick={() => setActiveStep(1)}
            onMouseEnter={() => setActiveStep(1)}
          />
          <ShowroomCard 
            step={2}
            title="Smart Automation"
            desc="Automate repetitive workflows and let your team focus on what truly matters."
            isActive={activeStep === 2}
            onClick={() => setActiveStep(2)}
            onMouseEnter={() => setActiveStep(2)}
          />
          <ShowroomCard 
            step={3}
            title="Secure Collaboration"
            desc="Work together seamlessly with end-to-end encryption and role-based access control."
            isActive={activeStep === 3}
            onClick={() => setActiveStep(3)}
            onMouseEnter={() => setActiveStep(3)}
          />
        </div>
      </div>
    </section>
  )
}
