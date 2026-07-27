import express from "express";
import { createNote, getNotes, updatedNote, deleteNote } from "../controller/note.controller.js";

const router = express.Router();
router.post("/create-notes", createNote);
router.get("/get-notes", getNotes);
router.put("/update-notes/:id", updatedNote);
router.delete("/delete-notes/:id", deleteNote);
export default router;