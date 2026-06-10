// import { useState, useEffect, useCallback } from "react";
// import { fetchProjects } from "../graph/projectsApi";

// export default function useProjects() {
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const load = useCallback(async () => {
//     setLoading(true);
//     try {
//       const data = await fetchProjects();
//       setProjects(data);
//     } catch (e) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   return { projects, loading, error, reload: load };
// }

import { useState, useEffect, useCallback } from 'react'
import { fetchProjects } from '../graph/projectsApi'

export default function useProjects(siteId, projectsListId) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!siteId || !projectsListId) return
    setLoading(true)
    setError(null)

    let attempts = 0
    const maxAttempts = 5

    while (attempts < maxAttempts) {
      try {
        const data = await fetchProjects(siteId, projectsListId)
        setProjects(data)
        setLoading(false)
        return
      } catch (e) {
        attempts++
        console.warn('Retrying fetchProjects — attempt ' + attempts)
        if (attempts < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 2000))
        } else {
          setError('Failed to load projects. Please refresh.')
          setLoading(false)
        }
      }
    }
  }, [siteId, projectsListId])

  useEffect(() => { load() }, [load])

  return { projects, loading, error, reload: load }
}