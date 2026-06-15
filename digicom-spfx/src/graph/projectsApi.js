import { getGraphClient } from "./graphClient";

// ── Projects ──────────────────────────────────────────────

export async function fetchProjects(siteId, projectsListId) {
  const client = await getGraphClient();
  const res = await client
    .api(
      `/sites/${siteId}/lists/${projectsListId}/items?$expand=fields&$top=500`,
    )
    .get();
  return res.value;
}

export async function fetchProjectById(siteId, projectsListId, itemId) {
  const client = await getGraphClient();
  return client
    .api(
      `/sites/${siteId}/lists/${projectsListId}/items/${itemId}?$expand=fields`,
    )
    .get();
}

export async function createProject(siteId, projectsListId, fields) {
  const client = await getGraphClient();
  return client
    .api(`/sites/${siteId}/lists/${projectsListId}/items`)
    .post({ fields });
}

export async function updateProject(
  siteId,
  projectsListId,
  itemId,
  fields,
  etag,
) {
  const client = await getGraphClient();
  return client
    .api(`/sites/${siteId}/lists/${projectsListId}/items/${itemId}/fields`)
    .header("If-Match", etag)
    .patch(fields);
}

export async function deleteProject(siteId, projectsListId, itemId, etag) {
  const client = await getGraphClient();
  return client
    .api(`/sites/${siteId}/lists/${projectsListId}/items/${itemId}`)
    .header("If-Match", etag)
    .delete();
}

// ── Notes ─────────────────────────────────────────────────

export async function fetchNotesByProject(
  siteId,
  notesListId,
  projectLookupId,
) {
  const client = await getGraphClient();
  const res = await client
    .api(
      `/sites/${siteId}/lists/${notesListId}/items?$expand=fields&$top=500`,
    )
    .get();

  // Filter client-side to bypass SharePoint indexing and Graph API Lookup filtering errors
  return res.value.filter(
    (note) => String(note.fields?.ProjectLookupId) === String(projectLookupId),
  );
}

export async function createNote(siteId, notesListId, fields) {
  const client = await getGraphClient();
  return client
    .api(`/sites/${siteId}/lists/${notesListId}/items`)
    .post({ fields });
}

// ── Locations ─────────────────────────────────────────────

export async function fetchLocationsByProject(
  siteId,
  locationsListId,
  projectLookupId,
) {
  const client = await getGraphClient();
  const res = await client
    .api(
      `/sites/${siteId}/lists/${locationsListId}/items?$expand=fields&$top=200`,
    )
    .get();

  // Filter client-side to bypass SharePoint indexing and Graph API Lookup filtering errors
  return res.value.filter(
    (loc) => String(loc.fields?.ProjectLookupId) === String(projectLookupId),
  );
}

export async function createLocation(siteId, locationsListId, fields) {
  const client = await getGraphClient();
  return client
    .api(`/sites/${siteId}/lists/${locationsListId}/items`)
    .post({ fields });
}
