// import React, { useEffect, useState } from "react";
// import { setGraphClientFactory } from "./graph/graphClient";
// import Header from "./components/Header";
// import ProjectList from "./components/ProjectList";
// import ProjectDetail from "./components/ProjectDetail";
// import useInactivityTimer from "./hooks/useInactivityTimer";
// import "./styles/main.css";

// export default function App({ context, graphClientFactory }) {
//   const [selectedProjectId, setSelectedProjectId] = useState(null);
//   const account = {
//     name: context.pageContext.user.displayName,
//     email: context.pageContext.user.email,
//   };

//   useEffect(() => {
//     setGraphClientFactory(graphClientFactory);
//   }, [graphClientFactory]);

//   useInactivityTimer(15, () => {
//     window.location.href = context.pageContext.web.absoluteUrl;
//   });

//   return (
//     <div className="app">
//       <Header account={account} />
//       {selectedProjectId ? (
//         <ProjectDetail
//           projectId={selectedProjectId}
//           onBack={() => setSelectedProjectId(null)}
//           account={account}
//         />
//       ) : (
//         <ProjectList onSelectProject={setSelectedProjectId} account={account} />
//       )}
//     </div>
//   );
// }


// import React, { useEffect, useState } from 'react'
// import { setGraphClientFactory } from './graph/graphClient'
// import Header from './components/Header'
// import ProjectList from './components/ProjectList'
// import ProjectDetail from './components/ProjectDetail'
// import useInactivityTimer from './hooks/useInactivityTimer'

// export default function App({
//   context,
//   graphClientFactory,
//   siteId,
//   projectsListId,
//   notesListId,
//   locationsListId,
// }) {
//   const [selectedProjectId, setSelectedProjectId] = useState(null)
//   const [graphReady, setGraphReady] = useState(false)
//   const [configError, setConfigError] = useState(false)

//   const account = {
//     name: context.pageContext.user.displayName,
//     email: context.pageContext.user.email,
//   }

//   useInactivityTimer(15, () => {
//     window.location.href = context.pageContext.web.absoluteUrl
//   })

//   useEffect(() => {
//     if (!graphClientFactory) return

//     // Check IDs are configured
//     if (!siteId || !projectsListId || !notesListId || !locationsListId) {
//       setConfigError(true)
//       return
//     }

//     setGraphClientFactory(graphClientFactory)

//     const verifyAndInit = async () => {
//       let attempts = 0
//       const maxAttempts = 15

//       while (attempts < maxAttempts) {
//         try {
//           const client = await graphClientFactory.getClient('3')
//           await client.api('/me').select('displayName').get()
//           setGraphReady(true)
//           return
//         } catch (e) {
//           attempts++
//           console.warn('Graph initializing — attempt ' + attempts)
//           await new Promise(resolve => setTimeout(resolve, 1000))
//         }
//       }
//       setGraphReady(true)
//     }

//     verifyAndInit()
//   }, [graphClientFactory, siteId, projectsListId, notesListId, locationsListId])

//   // Config not set — show instructions
//   if (configError) {
//     return (
//       <div className="app">
//         <Header account={account} />
//         <div className="section-card" style={{ margin: '2rem' }}>
//           <div className="section-header">
//             <span className="section-title">CONFIGURATION REQUIRED</span>
//           </div>
//           <p className="section-hint">
//             Please configure the SharePoint List IDs for this web part.
//           </p>
//           <p className="section-hint">
//             1. Click the Edit button on this web part
//           </p>
//           <p className="section-hint">
//             2. Click the Settings icon (pencil) to open the property pane
//           </p>
//           <p className="section-hint">
//             3. Enter your SharePoint Site ID and all three List IDs
//           </p>
//           <p className="section-hint">
//             4. Click Apply
//           </p>
//         </div>
//       </div>
//     )
//   }

//   if (!graphReady) {
//     return (
//       <div className="app">
//         <Header account={account} />
//         <div className="app-loading">Connecting to SharePoint...</div>
//       </div>
//     )
//   }

//   const listConfig = { siteId, projectsListId, notesListId, locationsListId }

//   return (
//     <div className="app">
//       <Header account={account} />
//       {selectedProjectId
//         ? <ProjectDetail
//             projectId={selectedProjectId}
//             onBack={() => setSelectedProjectId(null)}
//             account={account}
//             listConfig={listConfig}
//           />
//         : <ProjectList
//             onSelectProject={setSelectedProjectId}
//             account={account}
//             listConfig={listConfig}
//           />
//       }
//     </div>
//   )
// }

import React, { useEffect, useState } from 'react'
import { setGraphClientFactory } from './graph/graphClient'
import Header from './components/Header'
import ProjectList from './components/ProjectList'
import ProjectDetail from './components/ProjectDetail'
import useInactivityTimer from './hooks/useInactivityTimer'

export default function App({
  context,
  graphClientFactory,
  siteId,
  projectsListId,
  notesListId,
  locationsListId,
}) {
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [graphReady, setGraphReady] = useState(false)
  const [configError, setConfigError] = useState(false)

  const account = {
    name: context.pageContext.user.displayName,
    email: context.pageContext.user.email,
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // 🚀 PUT STEP 2 RIGHT HERE (Merge Property Pane with .env Fallbacks)
  // ─────────────────────────────────────────────────────────────────────────────
  const activeSiteId = siteId || process.env.SPFX_SITE_ID;
  const activeProjectsListId = projectsListId || process.env.SPFX_PROJECTS_LIST_ID;
  const activeNotesListId = notesListId || process.env.SPFX_NOTES_LIST_ID;
  const activeLocationsListId = locationsListId || process.env.SPFX_LOCATIONS_LIST_ID;

  // Re-bundle into the exact listConfig shape your child components expect
  const listConfig = { 
    siteId: activeSiteId, 
    projectsListId: activeProjectsListId, 
    notesListId: activeNotesListId, 
    locationsListId: activeLocationsListId 
  }
  // ─────────────────────────────────────────────────────────────────────────────

  useInactivityTimer(15, () => {
    window.location.href = context.pageContext.web.absoluteUrl
  })

  useEffect(() => {
    if (!graphClientFactory) return

    // Updated check to use our active fallback values instead of raw props
    if (!activeSiteId || !activeProjectsListId || !activeNotesListId || !activeLocationsListId) {
      setConfigError(true)
      return
    }

    // Reset error if values exist
    setConfigError(false)
    setGraphClientFactory(graphClientFactory)

    const verifyAndInit = async () => {
      let attempts = 0
      const maxAttempts = 15

      while (attempts < maxAttempts) {
        try {
          const client = await graphClientFactory.getClient('3')
          await client.api('/me').select('displayName').get()
          setGraphReady(true)
          return
        } catch (e) {
          attempts++
          console.warn('Graph initializing — attempt ' + attempts)
          await new Promise(resolve => setTimeout(resolve, 1000))
        }
      }
      setGraphReady(true)
    }

    verifyAndInit()
    // Added active fallback variables to dependencies array
  }, [graphClientFactory, activeSiteId, activeProjectsListId, activeNotesListId, activeLocationsListId])

  // Config not set — show instructions
  if (configError) {
    return (
      <div className="app">
        <Header account={account} />
        <div className="section-card" style={{ margin: '2rem' }}>
          <div className="section-header">
            <span className="section-title">CONFIGURATION REQUIRED</span>
          </div>
          <p className="section-hint">
            Please configure the SharePoint List IDs for this web part.
          </p>
          <p className="section-hint">
            1. Click the Edit button on this web part
          </p>
          <p className="section-hint">
            2. Click the Settings icon (pencil) to open the property pane
          </p>
          <p className="section-hint">
            3. Enter your SharePoint Site ID and all three List IDs
          </p>
          <p className="section-hint">
            4. Changes apply automatically
          </p>
        </div>
      </div>
    )
  }

  if (!graphReady) {
    return (
      <div className="app">
        <Header account={account} />
        <div className="app-loading">Connecting to SharePoint...</div>
      </div>
    )
  }

  return (
    <div className="app">
      <Header account={account} />
      {selectedProjectId
        ? <ProjectDetail
            projectId={selectedProjectId}
            onBack={() => setSelectedProjectId(null)}
            account={account}
            listConfig={listConfig}
          />
        : <ProjectList
            onSelectProject={setSelectedProjectId}
            account={account}
            listConfig={listConfig}
          />
      }
    </div>
  )
}