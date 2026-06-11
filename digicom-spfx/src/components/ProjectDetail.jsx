import React, { useState, useEffect } from "react";
import {
  fetchProjectById,
  updateProject,
  deleteProject,
  createNote,
} from "../graph/projectsApi";
import StageProgressBar from "./StageProgressBar";
import DetailsTab from "./tabs/DetailsTab";
import ProjectLogTab from "./tabs/ProjectLogTab";
import GenerateSOWTab from "./tabs/GenerateSOWTab";
import { sanitise } from "../utils/sanitise";

const TABS = [
  { key: "details", label: "Details" },
  { key: "photos", label: "Photos" },
  { key: "log", label: "Project Log" },
  { key: "sow", label: "Generate SOW" },
];

export default function ProjectDetail({
  projectId,
  onBack,
  account,
  listConfig,
}) {
  const { siteId, projectsListId, notesListId } = listConfig;
  const [project, setProject] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const p = await fetchProjectById(siteId, projectsListId, projectId);
      setProject(p);
    } catch (e) {
      console.error("Failed to load project:", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [projectId]);

  async function handleStageChange(newStage) {
    if (!project || !project.fields) return;
    const oldStage = project.fields.Stage;
    if (oldStage === newStage) return;
    await updateProject(
      siteId,
      projectsListId,
      projectId,
      { Stage: newStage },
      project["@odata.etag"],
    );
    await createNote(siteId, notesListId, {
      Title: "Stage change",
      ProjectLookupId: parseInt(projectId),
      NoteType: "Stage change",
      Stage: newStage,
      NoteText: "Stage moved from " + oldStage + " to " + newStage,
      Logged: new Date().toISOString(),
    });
    await load();
  }

  async function handleDelete() {
    if (!window.confirm("Permanently delete this project and all its notes?"))
      return;
    await deleteProject(
      siteId,
      projectsListId,
      projectId,
      project["@odata.etag"],
    );
    onBack();
  }

  if (loading) return <div className="app-loading">Loading project...</div>;
  if (!project) return <div className="app-loading">Project not found.</div>;

  const f = project.fields || {};

  return (
    <div className="project-detail">
      <div className="detail-topbar">
        <button className="btn-back" onClick={onBack}>
          ← Projects
        </button>
        <div className="detail-title-block">
          <span className="detail-client">{sanitise(f.Client || "")}</span>
          <h1 className="detail-title">{sanitise(f.Title || "")}</h1>
        </div>
        <button className="btn-delete" onClick={handleDelete}>
          🗑
        </button>
      </div>

      <StageProgressBar
        currentStage={f.Stage}
        onStageChange={handleStageChange}
      />

      <div className="tab-bar">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={"tab-btn " + (activeTab === t.key ? "active" : "")}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === "details" && (
          <DetailsTab
            project={project}
            onSaved={load}
            listConfig={listConfig}
          />
        )}
        {activeTab === "photos" && (
          <div className="section-card">
            <div className="section-header">
              <span className="section-title">PHOTOS</span>
            </div>
            <p className="section-hint">
              Photos are stored in the SharePoint document library — one folder
              per project.
            </p>

            <a
              href={
                "https://scriptguru.sharepoint.com/sites/your-site/ProjectPhotos/" +
                sanitise(f.ProjectNumber || "")
              }
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{
                display: "inline-block",
                marginTop: "1rem",
                textDecoration: "none",
              }}
            >
              Open Photo Folder in SharePoint
            </a>
          </div>
        )}
        {activeTab === "log" && (
          <ProjectLogTab
            project={project}
            account={account}
            onNoteAdded={load}
            listConfig={listConfig}
          />
        )}
        {activeTab === "sow" && (
          <GenerateSOWTab project={project} listConfig={listConfig} />
        )}
      </div>
    </div>
  );
}
