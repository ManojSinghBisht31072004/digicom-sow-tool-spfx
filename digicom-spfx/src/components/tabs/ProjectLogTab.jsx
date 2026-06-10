// import React, { useEffect } from "react";
// import NoteInput from "../notes/NoteInput";
// import QuickCapture from "../notes/QuickCapture";
// import NoteTimeline from "../notes/NoteTimeline";
// import useNotes from "../../hooks/useNotes";

// export default function ProjectLogTab({ project, account, onNoteAdded }) {
//   const { notes, loading, reload } = useNotes(project.id);

//   useEffect(() => {
//     if (reload) reload();
//   }, [project.id]);

//   async function handleNoteAdded() {
//     await reload();
//     onNoteAdded();
//   }

//   return (
//     <div className="log-tab">
//       <NoteInput
//         project={project}
//         account={account}
//         onAdded={handleNoteAdded}
//       />
//       <QuickCapture stage={project.fields.Stage} />
//       <NoteTimeline notes={notes} loading={loading} />
//     </div>
//   );
// }


import React from 'react'
import NoteInput from '../notes/NoteInput'
import QuickCapture from '../notes/QuickCapture'
import NoteTimeline from '../notes/NoteTimeline'
import useNotes from '../../hooks/useNotes'

export default function ProjectLogTab({ project, account, onNoteAdded, listConfig }) {
  const { siteId, notesListId } = listConfig
  const { notes, loading, reload } = useNotes(siteId, notesListId, project.id)

  async function handleNoteAdded() {
    await reload()
    onNoteAdded()
  }

  return (
    <div className="log-tab">
      <NoteInput
        project={project}
        account={account}
        onAdded={handleNoteAdded}
        listConfig={listConfig}
      />
      <QuickCapture stage={project.fields.Stage} />
      <NoteTimeline notes={notes} loading={loading} />
    </div>
  )
}