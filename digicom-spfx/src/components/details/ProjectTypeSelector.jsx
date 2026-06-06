import React from 'react'

const TYPES = ['Supply & Install','Labour Only','De-rig / Re-rig','Other']

export default function ProjectTypeSelector({ value, onChange }) {
  return (
    <div className="section-card">
      <div className="toggle-group">
        {TYPES.map(t => (
          <button
            key={t}
            className={`toggle-btn ${value === t ? 'active' : ''}`}
            onClick={() => onChange(t)}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}