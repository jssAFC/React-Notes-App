import { useState } from "react";

import NoteApp from "./components/NoteApp";
import NoteList from "./components/NoteList";

const App = () => {
  const [notes, setNotes] = useState([]);

  const deleteNote = (id) => {
    const confirm=window.confirm("Are you sure you want to delete this note")

    if(confirm)
    setNotes(notes.filter((note) => note.id !== id));
  };
  return (
    <div className="bg-gray-300 min-h-screen flex flex-col items-center justify-start py-10 px-4 rounded-lg shadow-2xl w-full max-w-3xl mx-auto">
      <h1 className="text-center font-bold text-3xl p-6 text-gray-800">
        Notes App
      </h1>
      <NoteApp notes={notes} setNotes={setNotes} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
};

export default App;
