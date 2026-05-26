import React from 'react'
import { Check, X } from 'lucide-react'

export default function WhyChoose() {
  const comparisonRows = [
    { feature: 'AI-powered automation', flows: true, competitors: false },
    { feature: 'Unlimited projects', flows: true, competitors: false },
    { feature: '24/7 support', flows: true, competitors: true },
    { feature: 'No extra fees', flows: true, competitors: false },
    { feature: 'Real-time collaboration', flows: true, competitors: false }
  ]

  return (
    <section className="why-choose-section" id="why-choose">
      <div className="section-header">
        <h2 className="section-title">Why Choose FlowSaaS?</h2>
        <p className="section-subtitle">
          See how we compare to traditional solutions
        </p>
      </div>

      <div className="table-container">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature Set</th>
              <th className="col-flows">FlowSaaS</th>
              <th>Other Competitors</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, idx) => (
              <tr key={idx}>
                <td className="row-feature-title">{row.feature}</td>
                <td className="col-flows">
                  <span className="indicator-icon check" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <Check size={14} strokeWidth={3} style={{ color: '#10b981' }} />
                  </span>
                </td>
                <td>
                  {row.competitors ? (
                    <span className="indicator-icon check" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                      <Check size={14} strokeWidth={3} style={{ color: '#10b981' }} />
                    </span>
                  ) : (
                    <span className="indicator-icon cross" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                      <X size={14} strokeWidth={3} style={{ color: '#ef4444' }} />
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
