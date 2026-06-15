import React from "react";
import { sanitise } from "../utils/sanitise";

export default function Header({ account }) {
  return (
    <header className="header">
      <div className="header-left">
        <span className="header-logo">Digicom</span>
        <span className="header-divider" />
        <span className="header-title">Project Thread</span>
      </div>
      <div className="header-right">
        <span className="header-user">{sanitise(account?.name || "")}</span>
        {/* <button className="btn-logout" onClick={() => window.location.href = '/'}>
          Sign out
        </button> */}
      </div>
    </header>
  );
}
