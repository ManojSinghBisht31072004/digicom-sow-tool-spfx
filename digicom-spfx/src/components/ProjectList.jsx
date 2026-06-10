// import React, { useState, useEffect } from "react";
// import { fetchProjects } from "../graph/projectsApi";
// import ProjectCard from "./ProjectCard";
// import NewProjectModal from "./NewProjectModal";
// import { sanitise } from "../utils/sanitise";

// const STAGES = ["Sales", "Design", "Site Survey", "Install", "Service"];

// export default function ProjectList({ onSelectProject, account }) {
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [highestFirst, setHighestFirst] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   async function reload() {
//     setLoading(true);

//     let attempts = 0;
//     const maxAttempts = 5;

//     while (attempts < maxAttempts) {
//       try {
//         const data = await fetchProjects();
//         setProjects(data || []);
//         setLoading(false);
//         return;
//       } catch (e) {
//         attempts++;
//         console.warn("Retrying fetchProjects — attempt " + attempts);
//         if (attempts < maxAttempts) {
//           await new Promise((resolve) => setTimeout(resolve, 2000));
//         } else {
//           console.error("Failed to load projects. Please refresh.");
//           setLoading(false);
//         }
//       }
//     }
//   }

//   // Fetch projects automatically as soon as the component loads
//   useEffect(() => {
//     reload();
//   }, []);

//   const safeProjects = Array.isArray(projects) ? projects : [];
//   const filtered = safeProjects.filter((p) => {
//     const f = p.fields || {};
//     const q = search.toLowerCase();
//     return (
//       sanitise(f.Title || "")
//         .toLowerCase()
//         .includes(q) ||
//       sanitise(f.ProjectNumber || "")
//         .toLowerCase()
//         .includes(q) ||
//       sanitise(f.Client || "")
//         .toLowerCase()
//         .includes(q)
//     );
//   });

//   const sorted = [...filtered].sort((a, b) => {
//     const na = parseInt(a.fields?.ProjectNumber) || 0;
//     const nb = parseInt(b.fields?.ProjectNumber) || 0;
//     return highestFirst ? nb - na : na - nb;
//   });

//   return (
//     <main className="project-list-page">
//       <div className="project-list-header">
//         <h1 className="page-title">Projects</h1>
//         <button
//           className="btn-secondary"
//           onClick={reload}
//           disabled={loading}
//           style={{
//             marginRight: "1rem",
//             backgroundColor: "transparent",
//             color: "inherit",
//           }}
//         >
//           {loading ? "Refreshing..." : "↻ Refresh"}
//         </button>
//         <button className="btn-primary" onClick={() => setShowModal(true)}>
//           + New Project
//         </button>
//       </div>

//       <div className="search-bar-row">
//         <input
//           className="search-input"
//           placeholder="Search by number, name or client..."
//           value={search}
//           maxLength={255}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <label className="checkbox-label">
//           <input
//             type="checkbox"
//             checked={highestFirst}
//             onChange={(e) => setHighestFirst(e.target.checked)}
//           />
//           Highest number first
//         </label>
//       </div>

//       {STAGES.map((stage) => {
//         const group = sorted.filter((p) => p.fields?.Stage === stage);
//         if (group.length === 0) return null;
//         return (
//           <div key={stage} className="stage-group">
//             <div className="stage-group-header">
//               <span
//                 className={`stage-badge stage-${stage.toLowerCase().replace(" ", "-")}`}
//               >
//                 {stage}
//               </span>
//               <span className="stage-count">
//                 {group.length} project{group.length !== 1 ? "s" : ""}
//               </span>
//             </div>
//             <div className="project-cards">
//               {group.map((p) => (
//                 <ProjectCard
//                   key={p.id}
//                   project={p}
//                   onClick={() => onSelectProject(p.id)}
//                 />
//               ))}
//             </div>
//           </div>
//         );
//       })}

//       {showModal && (
//         <NewProjectModal
//           account={account}
//           onClose={() => setShowModal(false)}
//           onCreated={() => {
//             setShowModal(false);
//             reload(0);
//           }}
//         />
//       )}
//     </main>
//   );
// }

import React, { useState } from 'react'
import useProjects from '../hooks/useProjects'
import ProjectCard from './ProjectCard'
import NewProjectModal from './NewProjectModal'
import { sanitise } from '../utils/sanitise'

const STAGES = ['Sales', 'Design', 'Site Survey', 'Install', 'Service']

export default function ProjectList({ onSelectProject, account, listConfig }) {
  const { siteId, projectsListId, notesListId } = listConfig
  const { projects, loading, reload } = useProjects(siteId, projectsListId)
  const [search, setSearch] = useState('')
  const [highestFirst, setHighestFirst] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const filtered = projects.filter(p => {
    const f = p.fields || {}
    const q = search.toLowerCase()
    return (
      sanitise(f.Title || '').toLowerCase().includes(q) ||
      sanitise(f.ProjectNumber || '').toLowerCase().includes(q) ||
      sanitise(f.Client || '').toLowerCase().includes(q)
    )
  })

  const sorted = [...filtered].sort((a, b) => {
    const na = parseInt((a.fields || {}).ProjectNumber) || 0
    const nb = parseInt((b.fields || {}).ProjectNumber) || 0
    return highestFirst ? nb - na : na - nb
  })

  return (
    <main className="project-list-page">
      <div className="project-list-header">
        <h1 className="page-title">Projects</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + New Project
        </button>
      </div>

      <div className="search-bar-row">
        <input
          className="search-input"
          placeholder="Search by number, name or client..."
          value={search}
          maxLength={255}
          onChange={e => setSearch(e.target.value)}
        />
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={highestFirst}
            onChange={e => setHighestFirst(e.target.checked)}
          />
          Highest number first
        </label>
      </div>

      {loading && <p className="loading-text">Loading projects...</p>}

      {STAGES.map(stage => {
        const group = sorted.filter(p => (p.fields || {}).Stage === stage)
        if (group.length === 0) return null
        return (
          <div key={stage} className="stage-group">
            <div className="stage-group-header">
              <span className={"stage-badge stage-" + stage.toLowerCase().replace(' ', '-')}>
                {stage}
              </span>
              <span className="stage-count">
                {group.length} project{group.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="project-cards">
              {group.map(p => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  onClick={() => onSelectProject(p.id)}
                />
              ))}
            </div>
          </div>
        )
      })}

      {showModal && (
        <NewProjectModal
          account={account}
          listConfig={listConfig}
          onClose={() => setShowModal(false)}
          onCreated={() => { setShowModal(false); reload() }}
        />
      )}
    </main>
  )
}