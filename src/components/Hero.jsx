import React from 'react'
import { Play } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Transform The Way You Manage Your Business — <br />
            <span className="gradient-text">Smarter, Faster, Simpler.</span>
          </h1>
          <p className="hero-subtitle">
            A powerful SaaS platform to automate, analyze, and scale your workflow with ease.
          </p>
          <div className="hero-ctas">
            <a href="#pricing" className="btn btn-primary" style={{ boxShadow: '0 4px 20px rgba(255, 59, 112, 0.4)' }}>
              Get Started Free
            </a>
            <a href="#action" className="btn btn-outline">
              <Play size={16} fill="currentColor" className="play-svg" />
              Watch Video
            </a>
          </div>
        </div>

        <div className="hero-graphic-wrapper">
          {/* We render a beautiful, fully functional CSS-styled mockup card instead of a static image */}
          <div className="hero-graphic-card">
            <div className="dashboard-viewport">
              {/* Mockup Header */}
              <div className="mockup-header">
                <div className="mockup-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="mockup-tab-bar">
                  <span className="mockup-tab active">Overview</span>
                  <span className="mockup-tab">Analytics</span>
                  <span className="mockup-tab">Reports</span>
                </div>
              </div>

              {/* Mockup Body */}
              <div className="mockup-body">
                {/* Sidebar */}
                <div className="mockup-sidebar">
                  <div className="sidebar-item active"></div>
                  <div className="sidebar-item"></div>
                  <div className="sidebar-item"></div>
                  <div className="sidebar-item"></div>
                </div>

                {/* Main Content */}
                <div className="mockup-main">
                  {/* Two columns stats */}
                  <div className="mockup-row">
                    <div className="mockup-card">
                      <div className="stat-header">
                        <span className="stat-title">Active Users</span>
                        <span className="stat-badge">+12.4%</span>
                      </div>
                      <div className="stat-value">12.8k</div>
                    </div>
                    <div className="mockup-card">
                      <div className="stat-header">
                        <span className="stat-title">Monthly MRR</span>
                        <span className="stat-badge cyan">+18.2%</span>
                      </div>
                      <div className="stat-value">$24,950</div>
                    </div>
                  </div>

                  {/* Spark Chart Card */}
                  <div className="mockup-card chart-card">
                    <div className="chart-header">
                      <span>Weekly Performance</span>
                      <div className="chart-legend">
                        <span className="legend-dot pink"></span>
                        <span style={{ fontSize: '0.65rem', marginRight: '6px' }}>Tasks</span>
                        <span className="legend-dot cyan"></span>
                        <span style={{ fontSize: '0.65rem' }}>Sales</span>
                      </div>
                    </div>
                    
                    {/* Bar Chart Bars */}
                    <div className="bar-chart-visual">
                      {[
                        { pink: '45%', cyan: '60%' },
                        { pink: '55%', cyan: '70%' },
                        { pink: '40%', cyan: '50%' },
                        { pink: '65%', cyan: '85%' },
                        { pink: '75%', cyan: '90%' },
                        { pink: '50%', cyan: '75%' },
                        { pink: '80%', cyan: '95%' }
                      ].map((bar, idx) => (
                        <div key={idx} className="chart-bar-container">
                          <div className="chart-bar-pink" style={{ height: bar.pink }}></div>
                          <div className="chart-bar-cyan" style={{ height: bar.cyan }}></div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Floating Overlays */}
            <div className="floating-widget task-widget">
              <div className="widget-icon-bg pink">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
              </div>
              <div className="widget-info">
                <span className="widget-title">Automation Done</span>
                <span className="widget-desc">Sync'd 14 hours saved</span>
              </div>
            </div>

            <div className="floating-widget conversion-widget">
              <div className="widget-icon-bg cyan">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <div className="widget-info">
                <span className="widget-title">Conversion Rate</span>
                <span className="widget-desc">Increased by 4.2%</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
