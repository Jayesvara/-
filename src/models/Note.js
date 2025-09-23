import mongoose from "mongoose";

// Schema create karo aur model banao
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } // Adds createdAt and updatedAt fields
);

const Note = mongoose.model("Note", noteSchema);
export default Note;
