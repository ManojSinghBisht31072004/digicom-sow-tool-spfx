// import React, { useState, useEffect } from "react";
// import useNotes from "../../hooks/useNotes";
// import { generateSOWDocx } from "../../utils/sowGenerator";
// import { parseProjectFields } from "../../utils/projectFields";
// import { sanitise } from "../../utils/sanitise";
// import { formatDate } from "../../utils/formatDate";

// export default function GenerateSOWTab({ project }) {
//   const { notes, reload } = useNotes(project.id);
//   const f = project.fields;
//   const pf = parseProjectFields(f.ProjectFields);
//   const [exporting, setExporting] = useState(false);

//   useEffect(() => {
//     if (reload) reload();
//   }, [project.id]);

//   async function handleExportDocx() {
//     setExporting(true);
//     await generateSOWDocx(project, notes);
//     setExporting(false);
//   }

//   const sorted = [...notes].sort(
//     (a, b) => new Date(a.fields.Logged) - new Date(b.fields.Logged),
//   );

//   return (
//     <div className="sow-tab">
//       <div className="sow-actions">
//         <button className="btn-primary" onClick={() => window.print()}>
//           🖨️ Print / Save as PDF
//         </button>
//         <button
//           className="btn-secondary"
//           onClick={handleExportDocx}
//           disabled={exporting}
//         >
//           {exporting ? "Generating..." : "📄 Export as Word (.docx)"}
//         </button>
//       </div>

//       <div className="sow-document" id="sow-print">
//         <h1 className="sow-main-title">Statement of Work</h1>

//         <section className="sow-section">
//           <h2>Project Overview</h2>
//           <table className="sow-table">
//             <tbody>
//               <tr>
//                 <th>Project Name</th>
//                 <td>{sanitise(f.Title)}</td>
//               </tr>
//               <tr>
//                 <th>Project Number</th>
//                 <td>{sanitise(f.ProjectNumber)}</td>
//               </tr>
//               <tr>
//                 <th>Client</th>
//                 <td>{sanitise(f.Client)}</td>
//               </tr>
//               <tr>
//                 <th>Date</th>
//                 <td>
//                   {f.ProjectDate
//                     ? new Date(f.ProjectDate).toLocaleDateString("en-GB")
//                     : "—"}
//                 </td>
//               </tr>
//               <tr>
//                 <th>Stage</th>
//                 <td>{sanitise(f.Stage)}</td>
//               </tr>
//               <tr>
//                 <th>Project Type</th>
//                 <td>{sanitise(f.ProjectType)}</td>
//               </tr>
//               <tr>
//                 <th>Room Type</th>
//                 <td>{sanitise(f.RoomType)}</td>
//               </tr>
//             </tbody>
//           </table>
//         </section>

//         <section className="sow-section">
//           <h2>Client Expectations</h2>
//           <p>
//             <strong>How does the client expect the room to work?</strong>
//           </p>
//           <p>{sanitise(pf.clientExpectations) || "—"}</p>
//           <p>
//             <strong>Control Requirements:</strong>{" "}
//             {sanitise(pf.controlRequirements) || "—"}
//           </p>
//           <p>
//             <strong>Audio Requirements:</strong>{" "}
//             {sanitise(pf.audioRequirements) || "—"}
//           </p>
//           <p>
//             <strong>Camera / Video Requirements:</strong>{" "}
//             {sanitise(pf.cameraRequirements) || "—"}
//           </p>
//           <p>
//             <strong>Blinds / Peripheral Control:</strong>{" "}
//             {sanitise(pf.blindsPeripheral) || "—"}
//           </p>
//         </section>

//         <section className="sow-section">
//           <h2>Project Context</h2>
//           <p>
//             <strong>Background:</strong> {sanitise(pf.projectBackground) || "—"}
//           </p>
//           <p>
//             <strong>Target Delivery Date:</strong>{" "}
//             {sanitise(pf.targetDeliveryDate) || "—"}
//           </p>
//           <p>
//             <strong>Indicative Scale:</strong>{" "}
//             {sanitise(pf.indicativeScale) || "—"}
//           </p>
//           <p>
//             <strong>Remote Monitoring:</strong>{" "}
//             {pf.remoteMonitoring ? "Yes" : "No"}
//           </p>
//           <p>
//             <strong>Other Trades on Site:</strong>{" "}
//             {pf.otherTrades?.length ? pf.otherTrades.join(", ") : "—"}
//           </p>
//         </section>

//         <section className="sow-section">
//           <h2>Key Contacts</h2>
//           <table className="sow-table">
//             <thead>
//               <tr>
//                 <th>Role</th>
//                 <th>Name</th>
//                 <th>Email</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>Sales Engineer</td>
//                 <td>{sanitise(pf.salesEngineerName)}</td>
//                 <td>{sanitise(pf.salesEngineerEmail)}</td>
//               </tr>
//               <tr>
//                 <td>Project Manager</td>
//                 <td>{sanitise(pf.projectManagerName)}</td>
//                 <td>{sanitise(pf.projectManagerEmail)}</td>
//               </tr>
//               <tr>
//                 <td>Client Contact</td>
//                 <td>{sanitise(pf.clientContactName)}</td>
//                 <td>{sanitise(pf.clientContactEmail)}</td>
//               </tr>
//               <tr>
//                 <td>Client IT</td>
//                 <td>{sanitise(pf.clientITName)}</td>
//                 <td>{sanitise(pf.clientITEmail)}</td>
//               </tr>
//             </tbody>
//           </table>
//         </section>

//         <section className="sow-section">
//           <h2>Project Log</h2>
//           <table className="sow-table">
//             <thead>
//               <tr>
//                 <th>Date / Time</th>
//                 <th>Type</th>
//                 <th>Author</th>
//                 <th>Note</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sorted.map((n) => (
//                 <tr key={n.id}>
//                   <td>{formatDate(n.fields.Logged)}</td>
//                   <td>{sanitise(n.fields.NoteType)}</td>
//                   <td>{sanitise(n.fields.AuthorLookupValue || "")}</td>
//                   <td>{sanitise(n.fields.NoteText)}</td>
//                 </tr>
//               ))}
//               {sorted.length === 0 && (
//                 <tr>
//                   <td colSpan="4" style={{ textAlign: "center" }}>
//                     No notes recorded
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </section>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react'
import useNotes from '../../hooks/useNotes'
import { generateSOWDocx } from '../../utils/sowGenerator'
import { parseProjectFields } from '../../utils/projectFields'
import { sanitise } from '../../utils/sanitise'
import { formatDate } from '../../utils/formatDate'

export default function GenerateSOWTab({ project, listConfig }) {
  const { siteId, notesListId } = listConfig
  const { notes } = useNotes(siteId, notesListId, project.id)
  const f = project.fields || {}
  const pf = parseProjectFields(f.ProjectFields)
  const [exporting, setExporting] = useState(false)

  async function handleExportDocx() {
    setExporting(true)
    await generateSOWDocx(project, notes)
    setExporting(false)
  }

  const sorted = [...notes].sort((a, b) =>
    new Date(a.fields.Logged) - new Date(b.fields.Logged)
  )

  return (
    <div className="sow-tab">
      <div className="sow-actions">
        <button className="btn-primary" onClick={() => window.print()}>
          Print / Save as PDF
        </button>
        <button className="btn-secondary" onClick={handleExportDocx} disabled={exporting}>
          {exporting ? 'Generating...' : 'Export as Word (.docx)'}
        </button>
      </div>

      <div className="sow-document" id="sow-print">
        <h1 className="sow-main-title">Statement of Work</h1>

        <section className="sow-section">
          <h2>Project Overview</h2>
          <table className="sow-table">
            <tbody>
              <tr><th>Project Name</th><td>{sanitise(f.Title || '')}</td></tr>
              <tr><th>Project Number</th><td>{sanitise(f.ProjectNumber || '')}</td></tr>
              <tr><th>Client</th><td>{sanitise(f.Client || '')}</td></tr>
              <tr><th>Date</th><td>{f.ProjectDate ? new Date(f.ProjectDate).toLocaleDateString('en-GB') : '—'}</td></tr>
              <tr><th>Stage</th><td>{sanitise(f.Stage || '')}</td></tr>
              <tr><th>Project Type</th><td>{sanitise(f.ProjectType || '')}</td></tr>
              <tr><th>Room Type</th><td>{sanitise(f.RoomType || '')}</td></tr>
            </tbody>
          </table>
        </section>

        <section className="sow-section">
          <h2>Client Expectations</h2>
          <p>{sanitise(pf.clientExpectations) || '—'}</p>
          <p><strong>Control:</strong> {sanitise(pf.controlRequirements) || '—'}</p>
          <p><strong>Audio:</strong> {sanitise(pf.audioRequirements) || '—'}</p>
          <p><strong>Camera / Video:</strong> {sanitise(pf.cameraRequirements) || '—'}</p>
          <p><strong>Blinds / Peripheral:</strong> {sanitise(pf.blindsPeripheral) || '—'}</p>
        </section>

        <section className="sow-section">
          <h2>Project Context</h2>
          <p><strong>Background:</strong> {sanitise(pf.projectBackground) || '—'}</p>
          <p><strong>Target Delivery:</strong> {sanitise(pf.targetDeliveryDate) || '—'}</p>
          <p><strong>Indicative Scale:</strong> {sanitise(pf.indicativeScale) || '—'}</p>
          <p><strong>Remote Monitoring:</strong> {pf.remoteMonitoring ? 'Yes' : 'No'}</p>
        </section>

        <section className="sow-section">
          <h2>Key Contacts</h2>
          <table className="sow-table">
            <thead>
              <tr><th>Role</th><th>Name</th><th>Email</th></tr>
            </thead>
            <tbody>
              <tr><td>Sales Engineer</td><td>{sanitise(pf.salesEngineerName || '')}</td><td>{sanitise(pf.salesEngineerEmail || '')}</td></tr>
              <tr><td>Project Manager</td><td>{sanitise(pf.projectManagerName || '')}</td><td>{sanitise(pf.salesEngineerEmail || '')}</td></tr>
              <tr><td>Client Contact</td><td>{sanitise(pf.clientContactName || '')}</td><td>{sanitise(pf.clientContactEmail || '')}</td></tr>
              <tr><td>Client IT</td><td>{sanitise(pf.clientITName || '')}</td><td>{sanitise(pf.clientITEmail || '')}</td></tr>
            </tbody>
          </table>
        </section>

        <section className="sow-section">
          <h2>Project Log</h2>
          <table className="sow-table">
            <thead>
              <tr><th>Date / Time</th><th>Type</th><th>Author</th><th>Note</th></tr>
            </thead>
            <tbody>
              {sorted.map(n => (
                <tr key={n.id}>
                  <td>{formatDate(n.fields.Logged)}</td>
                  <td>{sanitise(n.fields.NoteType || '')}</td>
                  <td>{sanitise(n.fields.AuthorLookupValue || '')}</td>
                  <td>{sanitise(n.fields.NoteText || '')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  )
}