import React from "react";

const Note = ({ note,deleteNote }) => {

  return (
    <div
      key={note.id}
      className={`bg-gray-50 border border-gray-200 rounded p-4 shadow-sm border-l-4
         ${
           note.priority === "High"
             ? "border-l-red-600"
             : note.priority === "Medium"
             ? "border-l-amber-500"
             : "border-l-green-700"
         }`}
    >
      <h3 className="text-lg font-bold text-gray-700 mb-1">{note.title}</h3>
      <p className="text-sm text-gray-500 mb-1">
        Category:{" "}
        <span className="font-medium text-gray-700">{note.category}</span>
      </p>
      <p className="text-sm text-gray-500 mb-1">
        Priority:{" "}
        <span className="font-medium text-gray-700">{note.priority}</span>
      </p>
      <p className="text-gray-700">{note.description}</p>

      <button className="text-red-500 mt-4" onClick={()=>deleteNote(note.id)}>Delete</button>
    </div>
  );
};

export default Note;
