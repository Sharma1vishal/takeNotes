import { useEffect, useState } from "react";
import "./App.css";
import NoteMaker from "./components/NoteMaker";
import NotesShower from "./components/NotesShower";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(note) {
    setNotes((prev) => [note, ...prev]);
  }

  function deleteNote(index) {
    setNotes((prev) => prev.filter((_, i) => i !== index));
  }
  return (
    <div className="bg-black flex flex-col lg:flex-row  p-4 justify-between w-screen h-screen">
      <NoteMaker onAddNote={addNote} />

      {/* Vertical divider for large screens */}
      <div className="hidden lg:block h-full w-0.5 opacity-25 bg-white"></div>

      {/* Horizontal divider for small screens */}
      <div className="block lg:hidden w-full h-0.5 opacity-25 bg-white my-4"></div>

      <NotesShower notes={notes} onDelete={deleteNote} />
    </div>
  );
}

export default App;
