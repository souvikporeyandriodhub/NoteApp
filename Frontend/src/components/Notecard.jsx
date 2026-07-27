import React, { useContext, useState } from "react";
import { NoteContext } from "../context/createnotecontext";

export default function Notecard({ note }) {
  const { deleteNote, updateNote } = useContext(NoteContext);

  const [isEditing, setIsEditing] = useState(false);

  const [editData, setEditData] = useState({
    title: note?.title || "",
    content: note?.content || "",
  });

  const handleUpdate = async () => {
    if (!editData.title.trim() || !editData.content.trim()) {
      alert("Title and Content are required.");
      return;
    }

    await updateNote(note._id, editData);
    setIsEditing(false);
  };

  return (
    <div className="bg-slate-800 rounded-xl shadow-lg p-5 hover:shadow-xl transition duration-300">
      {isEditing ? (
        <>
          {/* Title */}
          <input
            type="text"
            className="w-full p-2 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
            value={editData.title}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
            }
          />

          {/* Content */}
          <textarea
            rows="4"
            className="w-full p-2 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            value={editData.content}
            onChange={(e) =>
              setEditData({ ...editData, content: e.target.value })
            }
          />

          <div className="flex gap-3">
            <button
              onClick={handleUpdate}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>

            <button
              onClick={() => {
                setEditData({
                  title: note.title,
                  content: note.content,
                });
                setIsEditing(false);
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          {/* Title */}
          <h2 className="text-2xl font-bold text-white">
            {note.title}
          </h2>

          {/* Content */}
          <p className="text-gray-300 mt-3 break-words">
            {note.content}
          </p>

          {/* Footer */}
          <div className="flex justify-between items-center mt-6">
            <span className="text-gray-400 text-sm">
              {note.createdAt
                ? new Date(note.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "No Date"}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => deleteNote(note._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
} 