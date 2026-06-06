import { useState, useEffect, useCallback } from 'react'
import { fetchNotesByProject } from '../graph/projectsApi'

export default function useNotes(projectLookupId) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (!projectLookupId) return
    setLoading(true)
    try {
      const data = await fetchNotesByProject(projectLookupId)
      setNotes(data)
    } finally {
      setLoading(false)
    }
  }, [projectLookupId])

  useEffect(() => { load() }, [load])

  return { notes, loading, reload: load }
}