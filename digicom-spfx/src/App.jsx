import React, { useEffect, useState } from "react";
import { setGraphClientFactory } from "./graph/graphClient";
import Header from "./components/Header";
import ProjectList from "./components/ProjectList";
import ProjectDetail from "./components/ProjectDetail";
import useInactivityTimer from "./hooks/useInactivityTimer";
import "./styles/main.css";

export default function App({ context, graphClientFactory }) {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const account = {
    name: context.pageContext.user.displayName,
    email: context.pageContext.user.email,
  };

  useEffect(() => {
    setGraphClientFactory(graphClientFactory);
  }, [graphClientFactory]);

  useInactivityTimer(15, () => {
    window.location.href = context.pageContext.web.absoluteUrl;
  });

  return (
    <div className="app">
      <Header account={account} />
      {selectedProjectId ? (
        <ProjectDetail
          projectId={selectedProjectId}
          onBack={() => setSelectedProjectId(null)}
          account={account}
        />
      ) : (
        <ProjectList onSelectProject={setSelectedProjectId} account={account} />
      )}
    </div>
  );
}
