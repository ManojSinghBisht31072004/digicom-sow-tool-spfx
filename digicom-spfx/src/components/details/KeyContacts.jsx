import React from 'react'

const CONTACTS = [
  ['DIGICOM SALES ENGINEER','salesEngineerName','salesEngineerEmail'],
  ['DIGICOM PROJECT MANAGER','projectManagerName','projectManagerEmail'],
  ['CLIENT PRIMARY CONTACT','clientContactName','clientContactEmail'],
  ['CLIENT IT CONTACT','clientITName','clientITEmail'],
]

export default function KeyContacts({ pf, onChange }) {
  return (
    <div className="section-card">
      <div className="section-header">
        <span className="section-title">KEY CONTACTS</span>
      </div>
      <div className="contacts-grid">
        {CONTACTS.map(([label, nameKey, emailKey]) => (
          <div key={label} className="contact-block">
            <div className="contact-role">{label}</div>
            <label className="field-label">Name</label>
            <input className="field-input" maxLength={255} placeholder="Full name"
              value={pf[nameKey]} onChange={e => onChange(nameKey, e.target.value)} />
            <label className="field-label">Email</label>
            <input className="field-input" maxLength={255} placeholder="name@digicom.ie"
              value={pf[emailKey]} onChange={e => onChange(emailKey, e.target.value)} />
          </div>
        ))}
      </div>
    </div>
  )
}