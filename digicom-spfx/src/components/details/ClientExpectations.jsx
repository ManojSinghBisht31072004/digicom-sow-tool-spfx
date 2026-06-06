import React from 'react'

export default function ClientExpectations({ pf, onChange }) {
  return (
    <div className="section-card">
      <div className="section-header">
        <span className="section-title">CLIENT EXPECTATIONS</span>
        <span className="section-badge badge-sales">SALES</span>
      </div>
      <p className="section-hint">Capture how the client expects the room to work — this drives control design, audio setup, camera behaviour, and peripheral requirements.</p>
      <label className="field-label">How does the client expect the room to work?</label>
      <textarea maxLength={10000} className="field-textarea large" value={pf.clientExpectations}
        onChange={e => onChange('clientExpectations', e.target.value)} />
      <div className="two-col">
        <div>
          <label className="field-label">Control Requirements</label>
          <textarea maxLength={10000} className="field-textarea" value={pf.controlRequirements}
            onChange={e => onChange('controlRequirements', e.target.value)} />
        </div>
        <div>
          <label className="field-label">Audio Requirements</label>
          <textarea maxLength={10000} className="field-textarea" value={pf.audioRequirements}
            onChange={e => onChange('audioRequirements', e.target.value)} />
        </div>
      </div>
      <div className="two-col">
        <div>
          <label className="field-label">Camera / Video Requirements</label>
          <textarea maxLength={10000} className="field-textarea" value={pf.cameraRequirements}
            onChange={e => onChange('cameraRequirements', e.target.value)} />
        </div>
        <div>
          <label className="field-label">Blinds / Peripheral Control</label>
          <textarea maxLength={10000} className="field-textarea" value={pf.blindsPeripheral}
            onChange={e => onChange('blindsPeripheral', e.target.value)} />
        </div>
      </div>
    </div>
  )
}