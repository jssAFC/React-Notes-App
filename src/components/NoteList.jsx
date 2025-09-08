import React from "react";
import Note from "./Note";

const NoteList = ({ notes, deleteNote }) => {

    const priorityMap={
    "High":3,
    "Medium":2,
    "Low":1
  }

  notes.sort((noteA,noteB)=>{
    const priorityA=priorityMap[noteA.priority] || 0;
    const priorityB=priorityMap[noteB.priority] || 0;

    return priorityA-priorityB
  })
  if (notes.length === 0)
    return (
      <p className="text-center py-8 text-gray-500 text-lg italic bg-cream-50 rounded-md shadow-sm w-full">
        No notes added yet
      </p>
    );

  return (
    <div className="w-full max-w-lg mx-auto bg-cream-100 rounded-lg shadow-md p-6 mt-6">
      <div className="flex flex-col gap-4">
        {notes.map((note) => {
          return <Note key={note.id} note={note} deleteNote={deleteNote} />;
        })}
      </div>
    </div>
  );
};

export default NoteList;
