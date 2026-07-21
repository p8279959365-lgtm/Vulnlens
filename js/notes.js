// ==========================================
// NOTES
// ==========================================

function getNotes() {
  return JSON.parse(localStorage.getItem("notes")) || {};
}

function saveNotes(notes) {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function getNote(cve) {
  const notes = getNotes();

  return notes[cve] || "";
}

function updateNote(cve, text) {
  const notes = getNotes();

  notes[cve] = text;

  saveNotes(notes);
}
