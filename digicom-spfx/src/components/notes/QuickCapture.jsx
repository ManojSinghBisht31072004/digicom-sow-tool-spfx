import React, { useState } from 'react'

const QUESTIONS = {
  Sales: ['Client brief received?','Budget confirmed?','Site visit arranged?','Competitors involved?'],
  Design: ['Any BoM changes from the quote?','Any equipment queries from design?','Third-party dependencies confirmed?','Client signed off?'],
  'Site Survey': ['Site access confirmed?','Ceiling heights measured?','Cable routes identified?','Photos taken?'],
  Install: ['Equipment on site?','Install complete?','Snagging list raised?','Client sign off obtained?'],
  Service: ['Issue logged?','Resolution confirmed?','Client notified?'],
}

export default function QuickCapture({ stage }) {
  const [dismissed, setDismissed] = useState(false)
  const questions = QUESTIONS[stage]
  if (!questions || dismissed) return null

  return (
    <div className="quick-capture">
      <div className="qc-header">
        <span>{stage.toUpperCase()} STAGE — QUICK CAPTURE</span>
        <button className="qc-close" onClick={() => setDismissed(true)}>✕</button>
      </div>
      {questions.map(q => (
        <button key={q} className="qc-item">{q}</button>
      ))}
    </div>
  )
}