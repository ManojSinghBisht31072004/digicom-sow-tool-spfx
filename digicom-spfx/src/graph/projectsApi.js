// import { getGraphClient } from "./graphClient";

// const SITE_ID =
//   "scriptguru.sharepoint.com,aae39143-228a-4d73-b79c-ff8131c3c38d,decb1e02-6448-4721-8f41-74fc949b2204";
// const PROJECTS_LIST_ID = "1ac6e774-d926-401a-9411-c5107114fb36";
// const NOTES_LIST_ID = "7ae38549-f7ea-4cab-8e7f-8d44c777b105";
// const LOCATIONS_LIST_ID = "442e0f01-a86e-4662-8fb1-63283e5bdaa6";

// const base = `/sites/${SITE_ID}/lists`;

// export async function fetchProjects() {
//   const client = await getGraphClient();
//   const res = await client
//     .api(`${base}/${PROJECTS_LIST_ID}/items`)
//     .expand("fields")
//     .top(500)
//     .get();
//   return res.value;
// }

// export async function createProject(fields) {
//   const client = await getGraphClient();
//   return client.api(`${base}/${PROJECTS_LIST_ID}/items`).post({ fields });
// }

// export async function updateProject(itemId, fields, etag) {
//   const client = await getGraphClient();
//   return client
//     .api(`${base}/${PROJECTS_LIST_ID}/items/${itemId}/fields`)
//     .header("If-Match", etag)
//     .patch(fields);
// }

// export async function deleteProject(itemId, etag) {
//   const client = await getGraphClient();
//   return client
//     .api(`${base}/${PROJECTS_LIST_ID}/items/${itemId}`)
//     .header("If-Match", etag)
//     .delete();
// }

// export async function fetchProjectById(itemId) {
//   const client = await getGraphClient();
//   return client
//     .api(`${base}/${PROJECTS_LIST_ID}/items/${itemId}`)
//     .expand("fields")
//     .get();
// }

// export async function fetchNotesByProject(projectLookupId) {
//   const client = await getGraphClient();
//   const res = await client
//     .api(`${base}/${NOTES_LIST_ID}/items`)
//     .expand("fields")
//     .top(500)
//     .get();

//   // Filter client-side to completely bypass SharePoint indexing and type mismatch errors
//   return res.value.filter((note) => {
//     return String(note.fields?.ProjectLookupId) === String(projectLookupId);
//   });
// }

// export async function createNote(fields) {
//   const client = await getGraphClient();
//   return client.api(`${base}/${NOTES_LIST_ID}/items`).post({ fields });
// }

// export async function fetchLocationsByProject(projectLookupId) {
//   const client = await getGraphClient();
//   const res = await client
//     .api(`${base}/${LOCATIONS_LIST_ID}/items`)
//     .expand("fields")
//     .top(200)
//     .get();

//   // Filter client-side to completely bypass SharePoint indexing and type mismatch errors
//   return res.value.filter((loc) => {
//     return String(loc.fields?.ProjectLookupId) === String(projectLookupId);
//   });
// }

// export async function uploadProjectPhoto(folderName, file) {
//   const client = await getGraphClient();
//   const siteUrl = `/sites/${SITE_ID}`;

//   // 1. Fetch drives (document libraries) to find ProjectPhotos
//   const drivesRes = await client.api(`${siteUrl}/drives`).get();
//   const photoDrive = drivesRes.value.find(
//     (d) => d.name === "ProjectPhotos" || d.name === "Project Photos",
//   );
//   if (!photoDrive) {
//     throw new Error("Could not find the ProjectPhotos document library.");
//   }

//   // 2. Upload the file to the dynamically named folder
//   const safePath = `${encodeURIComponent(folderName)}/${encodeURIComponent(file.name)}`;
//   return client
//     .api(`/drives/${photoDrive.id}/root:/${safePath}:/content`)
//     .put(file);
// }

// import { getGraphClient } from './graphClient'

// // ── Projects ──────────────────────────────────────────────

// export async function fetchProjects(siteId, projectsListId) {
//   const client = await getGraphClient()
//   const res = await client
//     .api("/sites/" + siteId + "/lists/" + projectsListId + "/items?$expand=fields&$top=500")
//     .get()
//   return res.value
// }

// export async function createProject(siteId, projectsListId, fields) {
//   const client = await getGraphClient()
//   return client
//     .api("/sites/" + siteId + "/lists/" + projectsListId + "/items")
//     .post({ fields })
// }

// export async function updateProject(siteId, projectsListId, itemId, fields, etag) {
//   const client = await getGraphClient()
//   return client
//     .api("/sites/" + siteId + "/lists/" + projectsListId + "/items/" + itemId + "/fields")
//     .header('If-Match', etag)
//     .patch(fields)
// }

// export async function deleteProject(siteId, projectsListId, itemId, etag) {
//   const client = await getGraphClient()
//   return client
//     .api("/sites/" + siteId + "/lists/" + projectsListId + "/items/" + itemId)
//     .header('If-Match', etag)
//     .delete()
// }

// export async function fetchProjectById(siteId, projectsListId, itemId) {
//   const client = await getGraphClient()
//   return client
//     .api("/sites/" + siteId + "/lists/" + projectsListId + "/items/" + itemId + "?$expand=fields")
//     .get()
// }

// Example: Fetching Projects with a local fallback
// export async function fetchProjects(siteId, projectsListId) {
//   // Use passed Property Pane ID first; if missing, fall back to the .env variable
//   const activeSiteId = siteId || process.env.SPFX_SITE_ID;
//   const activeListId = projectsListId || process.env.SPFX_PROJECTS_LIST_ID;

//   if (!activeSiteId || !activeListId) {
//     throw new Error("SharePoint Site ID or Projects List ID configuration is missing.");
//   }

//   const endpoint = `/sites/${activeSiteId}/lists/${activeListId}/items?expand=fields`;
  
//   // Your existing Graph client logic continues here...
// }

// // ── Notes ─────────────────────────────────────────────────

// export async function fetchNotesByProject(siteId, notesListId, projectLookupId) {
//   const client = await getGraphClient()
//   const res = await client
//     .api("/sites/" + siteId + "/lists/" + notesListId + "/items?$expand=fields&$filter=fields/ProjectLookupId eq " + projectLookupId + "&$top=500")
//     .get()
//   return res.value
// }

// export async function createNote(siteId, notesListId, fields) {
//   const client = await getGraphClient()
//   return client
//     .api("/sites/" + siteId + "/lists/" + notesListId + "/items")
//     .post({ fields })
// }

// // ── Locations ─────────────────────────────────────────────

// export async function fetchLocationsByProject(siteId, locationsListId, projectLookupId) {
//   const client = await getGraphClient()
//   const res = await client
//     .api("/sites/" + siteId + "/lists/" + locationsListId + "/items?$expand=fields&$filter=fields/ProjectLookupId eq " + projectLookupId + "&$top=200")
//     .get()
//   return res.value
// }

// export async function createLocation(siteId, locationsListId, fields) {
//   const client = await getGraphClient()
//   return client
//     .api("/sites/" + siteId + "/lists/" + locationsListId + "/items")
//     .post({ fields })
// }

import { getGraphClient } from './graphClient'

// Helper function to extract fallback configurations cleanly
function getConfig(siteId, listId, envSiteVar, envListVar) {
  const activeSiteId = siteId || process.env[envSiteVar];
  const activeListId = listId || process.env[envListVar];

  if (!activeSiteId || !activeListId) {
    throw new Error(`Configuration error: Missing Site ID (${envSiteVar}) or List ID (${envListVar}).`);
  }
  return { activeSiteId, activeListId };
}

// ── Projects ──────────────────────────────────────────────

export async function fetchProjects(siteId, projectsListId) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    projectsListId, 
    'SPFX_SITE_ID', 
    'SPFX_PROJECTS_LIST_ID'
  );

  const client = await getGraphClient()
  const res = await client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items?$expand=fields&$top=500`)
    .get()
  return res.value
}

export async function fetchProjectById(siteId, projectsListId, itemId) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    projectsListId, 
    'SPFX_SITE_ID', 
    'SPFX_PROJECTS_LIST_ID'
  );

  const client = await getGraphClient()
  return client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items/${itemId}?$expand=fields`)
    .get()
}

export async function createProject(siteId, projectsListId, fields) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    projectsListId, 
    'SPFX_SITE_ID', 
    'SPFX_PROJECTS_LIST_ID'
  );

  const client = await getGraphClient()
  return client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items`)
    .post({ fields })
}

export async function updateProject(siteId, projectsListId, itemId, fields, etag) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    projectsListId, 
    'SPFX_SITE_ID', 
    'SPFX_PROJECTS_LIST_ID'
  );

  const client = await getGraphClient()
  return client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items/${itemId}/fields`)
    .header('If-Match', etag)
    .patch(fields)
}

export async function deleteProject(siteId, projectsListId, itemId, etag) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    projectsListId, 
    'SPFX_SITE_ID', 
    'SPFX_PROJECTS_LIST_ID'
  );

  const client = await getGraphClient()
  return client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items/${itemId}`)
    .header('If-Match', etag)
    .delete()
}

// ── Notes ─────────────────────────────────────────────────

export async function fetchNotesByProject(siteId, notesListId, projectLookupId) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    notesListId, 
    'SPFX_SITE_ID', 
    'SPFX_NOTES_LIST_ID'
  );

  const client = await getGraphClient()
  const res = await client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items?$expand=fields&$filter=fields/ProjectLookupId eq ${projectLookupId}&$top=500`)
    .get()
  return res.value
}

export async function createNote(siteId, notesListId, fields) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    notesListId, 
    'SPFX_SITE_ID', 
    'SPFX_NOTES_LIST_ID'
  );

  const client = await getGraphClient()
  return client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items`)
    .post({ fields })
}

// ── Locations ─────────────────────────────────────────────

export async function fetchLocationsByProject(siteId, locationsListId, projectLookupId) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    locationsListId, 
    'SPFX_SITE_ID', 
    'SPFX_LOCATIONS_LIST_ID'
  );

  const client = await getGraphClient()
  const res = await client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items?$expand=fields&$filter=fields/ProjectLookupId eq ${projectLookupId}&$top=200`)
    .get()
  return res.value
}

export async function createLocation(siteId, locationsListId, fields) {
  const { activeSiteId, activeListId } = getConfig(
    siteId, 
    locationsListId, 
    'SPFX_SITE_ID', 
    'SPFX_LOCATIONS_LIST_ID'
  );

  const client = await getGraphClient()
  return client
    .api(`/sites/${activeSiteId}/lists/${activeListId}/items`)
    .post({ fields })
}