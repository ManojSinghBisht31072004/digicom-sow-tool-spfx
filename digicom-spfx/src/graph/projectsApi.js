import { getGraphClient } from './graphClient'

const SITE_ID = 'scriptguru.sharepoint.com,aae39143-228a-4d73-b79c-ff8131c3c38d,decb1e02-6448-4721-8f41-74fc949b2204'
const PROJECTS_LIST_ID = '1ac6e774-d926-401a-9411-c5107114fb36'
const NOTES_LIST_ID = '7ae38549-f7ea-4cab-8e7f-8d44c777b105'
const LOCATIONS_LIST_ID = '442e0f01-a86e-4662-8fb1-63283e5bdaa6'

const base = `/sites/${SITE_ID}/lists`

export async function fetchProjects() {
  const client = await getGraphClient()
  const res = await client
    .api(`${base}/${PROJECTS_LIST_ID}/items?expand=fields&$top=500`)
    .get()
  return res.value
}

export async function createProject(fields) {
  const client = await getGraphClient()
  return client
    .api(`${base}/${PROJECTS_LIST_ID}/items`)
    .post({ fields })
}

export async function updateProject(itemId, fields, etag) {
  const client = await getGraphClient()
  return client
    .api(`${base}/${PROJECTS_LIST_ID}/items/${itemId}/fields`)
    .header('If-Match', etag)
    .patch(fields)
}

export async function deleteProject(itemId, etag) {
  const client = await getGraphClient()
  return client
    .api(`${base}/${PROJECTS_LIST_ID}/items/${itemId}`)
    .header('If-Match', etag)
    .delete()
}

export async function fetchProjectById(itemId) {
  const client = await getGraphClient()
  return client
    .api(`${base}/${PROJECTS_LIST_ID}/items/${itemId}?expand=fields`)
    .get()
}

export async function fetchNotesByProject(projectLookupId) {
  const client = await getGraphClient()
  const res = await client
    .api(`${base}/${NOTES_LIST_ID}/items?expand=fields&$filter=fields/ProjectLookupId eq ${projectLookupId}&$top=500`)
    .get()
  return res.value
}

export async function createNote(fields) {
  const client = await getGraphClient()
  return client
    .api(`${base}/${NOTES_LIST_ID}/items`)
    .post({ fields })
}

export async function fetchLocationsByProject(projectLookupId) {
  const client = await getGraphClient()
  const res = await client
    .api(`${base}/${LOCATIONS_LIST_ID}/items?expand=fields&$filter=fields/ProjectLookupId eq ${projectLookupId}&$top=200`)
    .get()
  return res.value
}