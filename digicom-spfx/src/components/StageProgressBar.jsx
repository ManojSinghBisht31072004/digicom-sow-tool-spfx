import React from 'react'

const STAGES = ['Sales', 'Design', 'Site Survey', 'Install', 'Service']

export default function StageProgressBar({ currentStage, onStageChange }) {
  const currentIndex = STAGES.indexOf(currentStage)
  return (
    <div className="stage-progress">
      {STAGES.map((stage, i) => (
        <button
          key={stage}
          className={`stage-step ${i === currentIndex ? 'active' : ''} ${i < currentIndex ? 'done' : ''}`}
          onClick={() => onStageChange(stage)}
        >
          <span className="stage-dot" />
          <span className="stage-label">{stage}</span>
        </button>
      ))}
    </div>
  )
}