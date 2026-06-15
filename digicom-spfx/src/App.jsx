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
  photosDriveId,
}) {
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [graphReady, setGraphReady] = useState(false)
  const [configError, setConfigError] = useState(false)
  const [graphClient, setGraphClient] = useState(null)

  const account = {
    name: context.pageContext.user.displayName,
    email: context.pageContext.user.email,
  }

  const listConfig = { 
    siteId, 
    projectsListId, 
    notesListId, 
    locationsListId,
    photosDriveId,
    graphClient,
  }

  useInactivityTimer(15, () => {
    window.location.href = context.pageContext.web.absoluteUrl
  })

  useEffect(() => {
    if (!graphClientFactory) return

    if (!siteId || !projectsListId || !notesListId || !locationsListId || !photosDriveId) {
      setConfigError(true)
      return
    }

    setConfigError(false)
    setGraphClientFactory(graphClientFactory)

    const verifyAndInit = async () => {
      let attempts = 0
      const maxAttempts = 15

      while (attempts < maxAttempts) {
        try {
          const client = await graphClientFactory.getClient('3')
          await client.api('/me').select('displayName').get()
          setGraphClient(client)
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
  }, [graphClientFactory, siteId, projectsListId, notesListId, locationsListId, photosDriveId])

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
            3. Enter your SharePoint Site ID and all List/Drive IDs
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