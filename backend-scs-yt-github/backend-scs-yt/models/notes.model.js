import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const notesSchema = new Schema({
  title: String,
  description: String,
});

const NotesModel = model("notes", notesSchema);
export default NotesModel;
