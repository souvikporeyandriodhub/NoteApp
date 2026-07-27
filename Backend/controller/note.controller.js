import Note from "../model/note.model.js";

export const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        if(!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }
        const newNote = new Note({ title, content });
        await newNote.save();
        res.status(201).json({ message: "Note created successfully", note: newNote });
    } catch (error) {
        res.status(500).json({ message: "Error creating note", error });
    }
}
export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({ createdAt: -1 })
        res.status(200).json(notes)
    } catch (error) {
        res.status(500).json({ message: "Error fetching notes", error });
    }
}
export const updatedNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note updated successfully", note });
    } catch (error) {
        res.status(500).json({ message: "Error updating note", error });
    }
}
         

export const deleteNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully", note });
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error });
    }
}