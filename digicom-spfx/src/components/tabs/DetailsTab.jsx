// import React, { useState, useEffect } from "react";
// import { updateProject } from "../../graph/projectsApi";
// import {
//   parseProjectFields,
//   serialiseProjectFields,
// } from "../../utils/projectFields";
// import { sanitise } from "../../utils/sanitise";
// import ProjectTypeSelector from "../details/ProjectTypeSelector";
// import ClientExpectations from "../details/ClientExpectations";
// import ProjectContext from "../details/ProjectContext";
// import ProjectDetailsForm from "../details/ProjectDetailsForm";
// import KeyContacts from "../details/KeyContacts";

// export default function DetailsTab({ project, onSaved }) {
//   const f = project.fields;
//   const [pf, setPf] = useState(parseProjectFields(f.ProjectFields));
//   const [core, setCore] = useState({
//     Title: f.Title || "",
//     ProjectNumber: f.ProjectNumber || "",
//     Client: f.Client || "",
//     ProjectDate: f.ProjectDate?.split("T")[0] || "",
//     ProjectType: f.ProjectType || "Supply & Install",
//     RoomType: f.RoomType || "",
//   });
//   const [saving, setSaving] = useState(false);
//   const [saved, setSaved] = useState(false);

//   const setPfField = (k, v) => setPf((p) => ({ ...p, [k]: v }));
//   const setCoreField = (k, v) => setCore((c) => ({ ...c, [k]: v }));

//   async function handleSave() {
//     setSaving(true);
//     await updateProject(
//       project.id,
//       {
//         Title: sanitise(core.Title),
//         ProjectNumber: sanitise(core.ProjectNumber),
//         Client: sanitise(core.Client),
//         ProjectDate: core.ProjectDate || null,
//         ProjectType: core.ProjectType,
//         RoomType: core.RoomType,
//         ProjectFields: serialiseProjectFields(pf),
//       },
//       project["@odata.etag"],
//     );
//     setSaving(false);
//     setSaved(true);
//     setTimeout(() => setSaved(false), 2000);
//     onSaved();
//   }

//   return (
//     <div className="details-tab">
//       <ProjectTypeSelector
//         value={core.ProjectType}
//         onChange={(v) => setCoreField("ProjectType", v)}
//       />
//       <ClientExpectations pf={pf} onChange={setPfField} />
//       <ProjectContext pf={pf} onChange={setPfField} />
//       <ProjectDetailsForm core={core} onChange={setCoreField} />
//       <KeyContacts pf={pf} onChange={setPfField} />
//       <div className="save-row">
//         <button className="btn-primary" onClick={handleSave} disabled={saving}>
//           {saving ? "Saving..." : saved ? "Saved ✓" : "Save"}
//         </button>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react'
import { updateProject } from '../../graph/projectsApi'
import { parseProjectFields, serialiseProjectFields } from '../../utils/projectFields'
import { sanitise } from '../../utils/sanitise'
import ProjectTypeSelector from '../details/ProjectTypeSelector'
import ClientExpectations from '../details/ClientExpectations'
import ProjectContext from '../details/ProjectContext'
import ProjectDetailsForm from '../details/ProjectDetailsForm'
import KeyContacts from '../details/KeyContacts'

export default function DetailsTab({ project, onSaved, listConfig }) {
  const { siteId, projectsListId } = listConfig
  const f = project.fields || {}
  const [pf, setPf] = useState(parseProjectFields(f.ProjectFields))
  const [core, setCore] = useState({
    Title: f.Title || '',
    ProjectNumber: f.ProjectNumber || '',
    Client: f.Client || '',
    ProjectDate: f.ProjectDate?.split('T')[0] || '',
    ProjectType: f.ProjectType || 'Supply & Install',
    RoomType: f.RoomType || '',
    remoteMonitoring: pf.remoteMonitoring || false,
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const setPfField = (k, v) => setPf(p => ({ ...p, [k]: v }))
  const setCoreField = (k, v) => setCore(c => ({ ...c, [k]: v }))

  async function handleSave() {
    setSaving(true)
    await updateProject(siteId, projectsListId, project.id, {
      Title: sanitise(core.Title),
      ProjectNumber: sanitise(core.ProjectNumber),
      Client: sanitise(core.Client),
      ProjectDate: core.ProjectDate || null,
      ProjectType: core.ProjectType,
      RoomType: core.RoomType,
      ProjectFields: serialiseProjectFields({ ...pf, remoteMonitoring: core.remoteMonitoring }),
    }, project['@odata.etag'])
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
    onSaved()
  }

  return (
    <div className="details-tab">
      <ProjectTypeSelector value={core.ProjectType} onChange={v => setCoreField('ProjectType', v)} />
      <ClientExpectations pf={pf} onChange={setPfField} />
      <ProjectContext pf={pf} onChange={setPfField} />
      <ProjectDetailsForm core={core} onChange={setCoreField} />
      <KeyContacts pf={pf} onChange={setPfField} />
      <div className="save-row">
        <button className="btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : saved ? 'Saved ✓' : 'Save'}
        </button>
      </div>
    </div>
  )
}