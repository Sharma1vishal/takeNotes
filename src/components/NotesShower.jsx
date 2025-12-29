import NotesCard from "./NotesCard";

function NotesShower({ notes, onDelete }) {
  return (
    // 🔹 SCROLL CONTAINER
    <div
      className="
        border-2 border-amber-600
        w-full lg:w-[55%]
        h-full
        overflow-y-auto
        overflow-x-hidden

        [&::-webkit-scrollbar]:hidden
        [-ms-overflow-style:none]
        [scrollbar-width:none]
      "
    >
      {/* 🔹 MASONRY CONTAINER */}
      <div
        className="
          p-2
          columns-1
          sm:columns-2
          lg:columns-3
          gap-4
        "
      >
        {notes.map((note, index) => (
          <NotesCard
            key={note.id ?? index}
            note={note}
            onDelete={() => onDelete(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default NotesShower;
