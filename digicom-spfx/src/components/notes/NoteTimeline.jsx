import React from "react";
import NoteItem from "./NoteItem";

export default function NoteTimeline({ notes, loading }) {
  if (loading) return <p className="loading-text">Loading notes...</p>;
  if (!notes || notes.length === 0)
    return <p className="empty-text">No notes yet. Add the first one above.</p>;

  const sorted = [...notes].sort(
    (a, b) => new Date(b.fields.Logged) - new Date(a.fields.Logged),
  );

  return (
    <div className="note-timeline">
      {sorted.map((n) => (
        <NoteItem key={n.id} note={n} />
      ))}
    </div>
  );
}
