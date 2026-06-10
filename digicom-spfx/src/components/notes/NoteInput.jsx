// import React, { useState } from 'react'
// import { createNote } from '../../graph/projectsApi'
// import { sanitise } from '../../utils/sanitise'

// const NOTE_TYPES = ['Client said','Flag','Timeline','Equipment','Site note','Decision','Action']

// export default function NoteInput({ project, account, onAdded }) {
//   const [text, setText] = useState('')
//   const [type, setType] = useState('Note')
//   const [saving, setSaving] = useState(false)

//   async function handleAdd() {
//     if (!text.trim()) return
//     setSaving(true)
//     await createNote({
//       Title: sanitise(text.slice(0, 100)),
//       ProjectLookupId: parseInt(project.id),
//       NoteType: type,
//       Stage: project.fields.Stage,
//       NoteText: sanitise(text),
//       Logged: new Date().toISOString(),
//     })
//     setText('')
//     setType('Note')
//     setSaving(false)
//     onAdded()
//   }

//   return (
//     <div className="note-input">
//       <textarea
//         className="note-textarea"
//         placeholder="Add a note to this project... Site observations, client feedback, design decisions, anything worth capturing"
//         value={text}
//         maxLength={10000}
//         onChange={e => setText(e.target.value)}
//       />
//       <div className="note-type-row">
//         {NOTE_TYPES.map(t => (
//           <button
//             key={t}
//             className={`note-type-tag ${type === t ? 'selected' : ''}`}
//             onClick={() => setType(t)}
//           >
//             {t}
//           </button>
//         ))}
//       </div>
//       <div className="note-footer">
//         <span className="adding-as">Adding as <strong>{sanitise(account?.name || '')}</strong></span>
//         <button className="btn-primary" onClick={handleAdd} disabled={saving || !text.trim()}>
//           {saving ? 'Adding...' : 'Add Note'}
//         </button>
//       </div>
//     </div>
//   )
// }

import React, { useState } from 'react'
import { createNote } from '../../graph/projectsApi'
import { sanitise } from '../../utils/sanitise'

const NOTE_TYPES = ['Client said','Flag','Timeline','Equipment','Site note','Decision','Action']

export default function NoteInput({ project, account, onAdded, listConfig }) {
  const { siteId, notesListId } = listConfig
  const [text, setText] = useState('')
  const [type, setType] = useState('Note')
  const [saving, setSaving] = useState(false)

  async function handleAdd() {
    if (!text.trim()) return
    setSaving(true)
    await createNote(siteId, notesListId, {
      Title: sanitise(text.slice(0, 100)),
      ProjectLookupId: parseInt(project.id),
      NoteType: type,
      Stage: project.fields.Stage,
      NoteText: sanitise(text),
      Logged: new Date().toISOString(),
    })
    setText('')
    setType('Note')
    setSaving(false)
    onAdded()
  }

  return (
    <div className="note-input">
      <textarea
        className="note-textarea"
        placeholder="Add a note to this project... Site observations, client feedback, design decisions, anything worth capturing"
        value={text}
        maxLength={10000}
        onChange={e => setText(e.target.value)}
      />
      <div className="note-type-row">
        {NOTE_TYPES.map(t => (
          <button
            key={t}
            className={'note-type-tag ' + (type === t ? 'selected' : '')}
            onClick={() => setType(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="note-footer">
        <span className="adding-as">
          Adding as <strong>{sanitise(account?.name || '')}</strong>
        </span>
        <button
          className="btn-primary"
          onClick={handleAdd}
          disabled={saving || !text.trim()}
        >
          {saving ? 'Adding...' : 'Add Note'}
        </button>
      </div>
    </div>
  )
}