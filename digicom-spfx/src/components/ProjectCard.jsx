import React from "react";
import { sanitise } from "../utils/sanitise";

function timeAgo(iso) {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function ProjectCard({ project, onClick }) {
  const f = project.fields || {};
  return (
    <div
      className="project-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div className="card-top">
        <span className="card-title">{sanitise(f.Title || "")}</span>
        <span className="card-number">{sanitise(f.ProjectNumber || "")}</span>
      </div>
      <div className="card-client">{sanitise(f.Client || "")}</div>
      <div className="card-meta">
        <span>
          {f.NoteCount || 0} note{f.NoteCount !== 1 ? "s" : ""}
        </span>
        <span>{timeAgo(f.Modified)}</span>
      </div>
    </div>
  );
}
