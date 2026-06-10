// import React, { useState } from "react";
// // import { createProject } from '../graph/projectsApi'
// // import { createNote } from '../graph/projectsApi'

// import { createProject, createNote } from "../graph/projectsApi";
// import { sanitise } from "../utils/sanitise";

// export default function NewProjectModal({ account, onClose, onCreated }) {
//   const [form, setForm] = useState({
//     title: "",
//     projectNumber: "",
//     client: "",
//     stage: "Sales",
//     projectType: "Supply & Install",
//     projectDate: "",
//   });
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

//   async function handleCreate() {
//     if (
//       !form.title.trim() ||
//       !form.projectNumber.trim() ||
//       !form.client.trim()
//     ) {
//       setError("Project Name, Number and Client are required.");
//       return;
//     }
//     setSaving(true);
//     try {
//       const created = await createProject({
//         Title: sanitise(form.title),
//         ProjectNumber: sanitise(form.projectNumber),
//         Client: sanitise(form.client),
//         Stage: form.stage,
//         ProjectType: form.projectType,
//         ProjectDate: form.projectDate || new Date().toISOString(),
//         ProjectFields: "{}",
//       });
//       await createNote({
//         Title: "Project created",
//         ProjectLookupId: parseInt(created.id),
//         NoteType: "Stage change",
//         Stage: "Sales",
//         NoteText: `Project created by ${sanitise(account?.name || "unknown")}`,
//         Logged: new Date().toISOString(),
//       });
//       onCreated();
//     } catch (e) {
//       setError("Failed to create project. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <div className="modal-overlay" onClick={onClose}>
//       <div className="modal" onClick={(e) => e.stopPropagation()}>
//         <div className="modal-header">
//           <h2>New Project</h2>
//           <button className="modal-close" onClick={onClose}>
//             ✕
//           </button>
//         </div>
//         {error && <p className="form-error">{error}</p>}
//         <div className="form-group">
//           <label>Project Name *</label>
//           <input
//             maxLength={255}
//             value={form.title}
//             onChange={(e) => set("title", e.target.value)}
//           />
//         </div>
//         <div className="form-group">
//           <label>Project Number *</label>
//           <input
//             maxLength={255}
//             value={form.projectNumber}
//             onChange={(e) => set("projectNumber", e.target.value)}
//           />
//         </div>
//         <div className="form-group">
//           <label>Client Name *</label>
//           <input
//             maxLength={255}
//             value={form.client}
//             onChange={(e) => set("client", e.target.value)}
//           />
//         </div>
//         <div className="form-group">
//           <label>Stage</label>
//           <select
//             value={form.stage}
//             onChange={(e) => set("stage", e.target.value)}
//           >
//             {["Sales", "Design", "Site Survey", "Install", "Service"].map(
//               (s) => (
//                 <option key={s}>{s}</option>
//               ),
//             )}
//           </select>
//         </div>
//         <div className="form-group">
//           <label>Project Type</label>
//           <select
//             value={form.projectType}
//             onChange={(e) => set("projectType", e.target.value)}
//           >
//             {[
//               "Supply & Install",
//               "Labour Only",
//               "De-rig / Re-rig",
//               "Other",
//             ].map((s) => (
//               <option key={s}>{s}</option>
//             ))}
//           </select>
//         </div>
//         <div className="form-group">
//           <label>Date</label>
//           <input
//             type="date"
//             value={form.projectDate}
//             onChange={(e) => set("projectDate", e.target.value)}
//           />
//         </div>
//         <div className="modal-footer">
//           <button className="btn-secondary" onClick={onClose}>
//             Cancel
//           </button>
//           <button
//             className="btn-primary"
//             onClick={handleCreate}
//             disabled={saving}
//           >
//             {saving ? "Creating..." : "Create Project"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react'
import { createProject, createNote } from '../graph/projectsApi'
import { sanitise } from '../utils/sanitise'

export default function NewProjectModal({ account, listConfig, onClose, onCreated }) {
  const { siteId, projectsListId, notesListId } = listConfig
  const [form, setForm] = useState({
    title: '', projectNumber: '', client: '',
    stage: 'Sales', projectType: 'Supply & Install', projectDate: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function handleCreate() {
    if (!form.title.trim() || !form.projectNumber.trim() || !form.client.trim()) {
      setError('Project Name, Number and Client are required.')
      return
    }
    setSaving(true)
    try {
      const created = await createProject(siteId, projectsListId, {
        Title: sanitise(form.title),
        ProjectNumber: sanitise(form.projectNumber),
        Client: sanitise(form.client),
        Stage: form.stage,
        ProjectType: form.projectType,
        ProjectDate: form.projectDate || new Date().toISOString(),
        ProjectFields: '{}',
      })
      await createNote(siteId, notesListId, {
        Title: 'Project created',
        ProjectLookupId: created.id,
        NoteType: 'Stage change',
        Stage: 'Sales',
        NoteText: 'Project created by ' + sanitise(account?.name || 'unknown'),
        Logged: new Date().toISOString(),
      })
      onCreated()
    } catch (e) {
      setError('Failed to create project. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>New Project</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {error && <p className="form-error">{error}</p>}
        <div className="form-group">
          <label>Project Name *</label>
          <input maxLength={255} value={form.title}
            onChange={e => set('title', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Project Number *</label>
          <input maxLength={255} value={form.projectNumber}
            onChange={e => set('projectNumber', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Client Name *</label>
          <input maxLength={255} value={form.client}
            onChange={e => set('client', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Stage</label>
          <select value={form.stage} onChange={e => set('stage', e.target.value)}>
            {['Sales','Design','Site Survey','Install','Service'].map(s =>
              <option key={s}>{s}</option>
            )}
          </select>
        </div>
        <div className="form-group">
          <label>Project Type</label>
          <select value={form.projectType} onChange={e => set('projectType', e.target.value)}>
            {['Supply & Install','Labour Only','De-rig / Re-rig','Other'].map(s =>
              <option key={s}>{s}</option>
            )}
          </select>
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" value={form.projectDate}
            onChange={e => set('projectDate', e.target.value)} />
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleCreate} disabled={saving}>
            {saving ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </div>
    </div>
  )
}