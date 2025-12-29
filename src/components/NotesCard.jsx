import React from "react";

function NotesCard({ note, onDelete }) {
  return (
    <div
      className="
        bg-amber-50
        w-full
        mb-4
        break-inside-avoid

        rounded-sm
        p-2
        shadow-sm
      "
    >
      <div className="flex justify-between gap-2  items-center  bg-amber-200 px-2 py-1">
        <h1 className="font-semibold flex wrap-anywhere">{note.title}</h1>

        <button
          onClick={onDelete}
          className="bg-red-500 text-white px-2 py-0.5 rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>

      <p className="mt-2 text-sm break-words">{note.notes}</p>
    </div>
  );
}

export default NotesCard;
