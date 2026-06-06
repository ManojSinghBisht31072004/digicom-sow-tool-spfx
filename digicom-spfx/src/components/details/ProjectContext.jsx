import React from 'react'

const BACKGROUNDS = ['New Build','Refurbishment','Tender','Framework']
const SCALES = ['— Select range —','Under £10k','£10k–£50k','£50k–£100k','£100k–£250k','Over £250k']

export default function ProjectContext({ pf, onChange }) {
  return (
    <div className="section-card">
      <div className="section-header">
        <span className="section-title">PROJECT CONTEXT</span>
        <span className="section-badge badge-sales">SALES</span>
      </div>
      <label className="field-label">PROJECT BACKGROUND</label>
      <div className="toggle-group">
        {BACKGROUNDS.map(b => (
          <button key={b}
            className={`toggle-btn ${pf.projectBackground === b ? 'active' : ''}`}
            onClick={() => onChange('projectBackground', b)}>
            {b}
          </button>
        ))}
      </div>
      <div className="two-col" style={{ marginTop: '1rem' }}>
        <div>
          <label className="field-label">Target Delivery Date (client's deadline)</label>
          <input type="date" className="field-input" value={pf.targetDeliveryDate}
            onChange={e => onChange('targetDeliveryDate', e.target.value)} />
        </div>
        <div>
          <label className="field-label">Indicative Scale</label>
          <select className="field-select" value={pf.indicativeScale}
            onChange={e => onChange('indicativeScale', e.target.value)}>
            {SCALES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <label className="field-label" style={{ marginTop: '1rem' }}>OTHER TRADES ON SITE (flag early — affects Design dependencies)</label>
      <div className="toggle-group">
        {[['meContractor','M&E Contractor'],['itContractor','IT Contractor'],['mainContractor','Main Contractor'],['architect','Architect']].map(([k, label]) => (
          <button key={k}
            className={`toggle-btn ${pf[k] ? 'active' : ''}`}
            onClick={() => onChange(k, !pf[k])}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}