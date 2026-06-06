import React from 'react'
import { sanitise } from '../../utils/sanitise'
import { formatDate } from '../../utils/formatDate'

export default function NoteItem({ note }) {
  const f = note.fields
  const isSystem = f.NoteType === 'Stage change'

  return (
    <div className={`note-item ${isSystem ? 'note-system' : ''}`}>
      <div className="note-meta">
        <span className="note-author">{sanitise(f.AuthorLookupValue || '')}</span>
        <span className="note-date">{formatDate(f.Logged)}</span>
        {!isSystem && (
          <span className={`note-badge badge-${(f.NoteType || '').toLowerCase().replace(' ', '-')}`}>
            {sanitise(f.NoteType)}
          </span>
        )}
      </div>
      <p className={`note-text ${isSystem ? 'note-text-system' : ''}`}>
        {sanitise(f.NoteText)}
      </p>
    </div>
  )
}