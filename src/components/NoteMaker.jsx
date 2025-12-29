import React, { useState } from "react";

function NoteMaker({ onAddNote }) {
  const [title, setTitle] = useState("");
  const [singlenote, setSingleNote] = useState("");
  console.log(onAddNote);

  // function submitNotes(e) {
  //   e.preventDefault();

  //   data.unshift({
  //     title: title,
  //     notes: singlenote,
  //   });

  //   localStorage.setItem("notes", JSON.stringify(data));
  // }

  function submitNotes(e) {
    e.preventDefault();
    onAddNote({
      title: title,
      notes: singlenote,
      id: Date.now(),
    });

    setTitle("");
    setSingleNote("");
  }

  return (
    <div className="bg-amber-50 w-[40%]  lg:h-[90%] min-h-fit rounded-sm sm:self-center ">
      <form action="submit" className=" gap-2 p-4" onSubmit={submitNotes}>
        <div>
          <label
            htmlFor="title"
            className="block mb-2.5 text-lg font-bold text-heading"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={title}
            maxlength="40"
            onChange={(title) => setTitle(title.target.value)}
            className="bg-neutral-secondary-medium outline-none border-4  border-l-blue-700
             border-b-blue-700 text-heading text-sm rounded-base  w-full px-3 py-2.5 text-[16px] 
             active:border-r-blue-700
              active:border-t-blue-700"
            placeholder="about what"
            required
          />
        </div>
        <hr className="opacity-25 mt-4 mb-1" />
        <div>
          <label
            htmlFor="notes"
            className="block mb-2.5 text-lg font-bold text-heading"
          >
            Take Notes
          </label>
          <textarea
            name="notes"
            onChange={(notes) => setSingleNote(notes.target.value)}
            value={singlenote}
            id="notes"
            className=" lg:h-[80%] outline-none border-4  text-heading text-sm rounded-base 
              w-full min-h-[150px] p-2 text-[16px] border-r-blue-700 border-t-blue-700 
              active:border-l-blue-700 active:border-b-blue-700"
            placeholder="Taking notes ...."
          />
        </div>
        <button
          type="submit"
          className="
            mt-4 w-full 
            bg-amber-50 text-heading text-[16px] font-semibold

            border-4
            border-l-blue-700
            border-b-blue-700
            border-r-blue-700
            border-t-blue-700

            rounded-base
            px-4 py-2.5

            transition-all duration-150

            hover:bg-amber-100
            active:bg-amber-200
            active:translate-y-[1px]

            focus:outline-none
            focus:border-blue-900
            "
        >
          Submit
        </button>
        <div className="flex w-full justify-between p-2.5 pb-0">
          <img
            className=" lg:inline sm:hidden self-center min-w-[100px]"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTENwquscEyATuJyr2yI3SDhETN4iDr9FRRMw&s"
            alt=""
          />
          <img
            className="lg:inline sm:hidden self-center rounded-2xl min-w-[100px]"
            src="https://media.tenor.com/Nxo9h7sUnRIAAAAM/spongebob-patrick.gif"
            alt=""
          />
        </div>
      </form>
    </div>
  );
}

export default NoteMaker;
