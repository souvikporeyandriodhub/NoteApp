import React, { useContext } from "react";
import { NoteContext } from "../context/createnotecontext";
import Notecard from "../components/Notecard";

export default function Home() {
  const { notes, loading } = useContext(NoteContext);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center bg-[#0f172a]">
        <h1 className="text-3xl text-white font-bold">
          Loading Notes...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#0f172a] px-6 py-8">
      {notes.length === 0 ? (
        <h2 className="text-center text-white text-2xl">
          No Notes Found
        </h2>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <Notecard
              key={note._id}
              note={note}
            />
          ))}
        </div>
      )}
    </div>
  );
}