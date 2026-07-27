import { createContext, useEffect, useState } from "react";
import BACKEND_URL from "../api/url";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= GET NOTES =================
  const getNotes = async () => {
    try {
      const response = await BACKEND_URL.get("/get-notes");

      console.log("Backend Response:", response.data);

      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getNotes();
  }, []);

  // ================= CREATE NOTE =================
  const createNote = async (note) => {
    try {
      const response = await BACKEND_URL.post("/create-notes", note);

      setNotes((prev) => [response.data.note, ...prev]);

      return response.data.note;
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  // ================= UPDATE NOTE =================
  const updateNote = async (id, note) => {
    try {
      const response = await BACKEND_URL.put(
        `/update-notes/${id}`,
        note
      );

      setNotes((prev) =>
        prev.map((n) =>
          n._id === id ? response.data.note : n
        )
      );

      return response.data.note;
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  // ================= DELETE NOTE =================
  const deleteNote = async (id) => {
    try {
      await BACKEND_URL.delete(`/delete-notes/${id}`);

      setNotes((prev) =>
        prev.filter((n) => n._id !== id)
      );
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        loading,
        getNotes,
        createNote,
        updateNote,
        deleteNote,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};