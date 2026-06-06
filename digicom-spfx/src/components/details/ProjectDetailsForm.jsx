import React from 'react'

export default function ProjectDetailsForm({ core, onChange }) {
  return (
    <div className="section-card">
      <div className="section-header">
        <span className="section-title">PROJECT DETAILS</span>
      </div>
      <div className="two-col">
        <div>
          <label className="field-label">Project Name</label>
          <input className="field-input" maxLength={255} value={core.Title}
            onChange={e => onChange('Title', e.target.value)} />
        </div>
        <div>
          <label className="field-label">Project Number</label>
          <input className="field-input" maxLength={255} value={core.ProjectNumber}
            onChange={e => onChange('ProjectNumber', e.target.value)} />
        </div>
      </div>
      <div className="two-col">
        <div>
          <label className="field-label">Client Name</label>
          <input className="field-input" maxLength={255} value={core.Client}
            onChange={e => onChange('Client', e.target.value)} />
        </div>
        <div>
          <label className="field-label">Date</label>
          <input type="date" className="field-input" value={core.ProjectDate}
            onChange={e => onChange('ProjectDate', e.target.value)} />
        </div>
      </div>
      <div className="section-subheader">REMOTE MONITORING</div>
      <label className="toggle-switch-label">
        <div className={`toggle-switch ${core.remoteMonitoring ? 'on' : ''}`}
          onClick={() => onChange('remoteMonitoring', !core.remoteMonitoring)}>
          <div className="toggle-thumb" />
        </div>
        Remote monitoring required
      </label>
    </div>
  )
}