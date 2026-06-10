// import { useState, useEffect, useCallback } from 'react'
// import { fetchNotesByProject } from '../graph/projectsApi'

// export default function useNotes(projectLookupId) {
//   const [notes, setNotes] = useState([])
//   const [loading, setLoading] = useState(true)

//   const load = useCallback(async () => {
//     if (!projectLookupId) return
//     setLoading(true)
//     try {
//       const data = await fetchNotesByProject(projectLookupId)
//       setNotes(data)
//     } finally {
//       setLoading(false)
//     }
//   }, [projectLookupId])

//   useEffect(() => { load() }, [load])

//   return { notes, loading, reload: load }
// }

import { useState, useEffect, useCallback } from 'react'
import { fetchNotesByProject } from '../graph/projectsApi'

export default function useNotes(siteId, notesListId, projectLookupId) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (!siteId || !notesListId || !projectLookupId) return
    setLoading(true)
    try {
      const data = await fetchNotesByProject(siteId, notesListId, projectLookupId)
      setNotes(data)
    } catch (e) {
      console.error('Failed to load notes:', e)
    } finally {
      setLoading(false)
    }
  }, [siteId, notesListId, projectLookupId])

  useEffect(() => { load() }, [load])

  return { notes, loading, reload: load }
}