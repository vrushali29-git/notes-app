import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addNote, updateNote } from "../redux/notesSlice";
import { v4 as uuidv4 } from "uuid";

const NoteForm = ({ isOpen, onClose, editNote }) => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setBody(editNote.body);
      setTags(editNote.tags.join(", "));
    } else {
      setTitle("");
      setBody("");
      setTags("");
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const note = {
      id: editNote ? editNote.id : uuidv4(),
      title,
      body,
      tags: tags.split(",").map((t) => t.trim()),
    };

    if (editNote) {
      dispatch(updateNote(note));
    } else {
      dispatch(addNote(note));
    }
    setTitle("");
    setBody("");
    setTags("");

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-[#FFF6F2] rounded-3xl p-6 w-full max-w-md shadow-xl border border-[#FBD8C4] space-y-3"
      >
        <h2 className="text-2xl font-semibold text-center text-[#4B3B33]">
          {editNote ? "Edit Note" : "Add Note"}
        </h2>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full p-3 rounded-2xl border border-[#FBD8C4] bg-[#FEECE0] placeholder-[#B08A7A] text-[#4B3B33] focus:ring-2 focus:ring-[#F6A88E] focus:outline-none"
        />

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your note..."
          className="w-full p-3 h-28 rounded-2xl border border-[#FBD8C4] bg-[#FEECE0] placeholder-[#B08A7A] text-[#4B3B33] focus:ring-2 focus:ring-[#F6A88E] focus:outline-none resize-none"
        />

        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags (comma separated)"
          className="w-full p-3 rounded-2xl border border-[#FBD8C4] bg-[#FEECE0] placeholder-[#B08A7A] text-[#4B3B33] focus:ring-2 focus:ring-[#F6A88E] focus:outline-none"
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-2xl border border-[#FBD8C4] bg-white text-[#4B3B33] hover:bg-[#FFE3D6] transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-2xl bg-gradient-to-r from-[#F6A88E] to-[#F8C3A8] text-white font-medium shadow-md hover:opacity-90 transition"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
