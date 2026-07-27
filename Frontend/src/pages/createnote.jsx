import React, { useContext, useState } from "react";
import { NoteContext } from "../context/createnotecontext";
import { useNavigate } from "react-router-dom";

export default function CreateNote() {

  const { createNote } = useContext(NoteContext);

  const navigate = useNavigate();

  const [note, setNote] = useState({
    title: "",
    content: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    await createNote(note);

    navigate("/");
  };

  return (
    <div className="min-h-[80vh] bg-[#0f172a] flex justify-center items-center">

      <form
        onSubmit={submitHandler}
        className="bg-slate-800 p-8 rounded-xl w-[450px]"
      >

        <h1 className="text-3xl font-bold text-blue-400 text-center mb-6">
          Create a New Note
        </h1>

        <input
          type="text"
          placeholder="Enter title..."
          className="w-full bg-slate-700 p-3 rounded text-white mb-5"
          value={note.title}
          onChange={(e) =>
            setNote({ ...note, title: e.target.value })
          }
        />

        <textarea
          rows="6"
          placeholder="Write your note..."
          className="w-full bg-slate-700 p-3 rounded text-white mb-5"
          value={note.content}
          onChange={(e) =>
            setNote({ ...note, content: e.target.value })
          }
        />

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded text-white font-semibold"
        >
          Add Note
        </button>

      </form>

    </div>
  );
}