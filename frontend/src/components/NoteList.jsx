import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSearchTag, deleteNote } from "../redux/notesSlice";
import NoteCard from "./NoteCard";
import NoteForm from "./NoteForm";
import { Plus, Filter } from "lucide-react";
import sticker from "../assets/CreateNote.png"

const NoteList = () => {
  const dispatch = useDispatch();
  const { notes, searchTag } = useSelector((state) => state.notes);
  const [isOpen, setIsOpen] = useState(false);
  const [editNote, setEditNote] = useState(null);

  const handleDelete = (id) => {
    dispatch(deleteNote(id));
  };

  const filteredNotes = notes.filter((note) =>
    searchTag ? note.tags.some((t) => t.toLowerCase().includes(searchTag)) : true
  );

  return (
    <div className="min-h-screen bg-[#FFF6F2] flex flex-col items-center p-6 relative transition-all duration-300 font-sans">
      {/* Header */}
      <header className="mt-6 mb-3 text-center">
        <h1
          className="text-5xl md:text-6xl text-[#4B3B33] drop-shadow-[0_2px_3px_rgba(0,0,0,0.1)]"
          style={{ fontFamily: "'Alex Brush', cursive" }}
        >
          My Notes
        </h1>
      </header>

      {/* Search Bar */}
      <div className="relative w-full max-w-md mb-8 flex justify-center">
        <div className="relative w-full">
          <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#C5866D]" />
          <input
            type="text"
            placeholder="Filter notes using tags..."
            value={searchTag}
            onChange={(e) => dispatch(setSearchTag(e.target.value.toLowerCase()))}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-[#FEECE0] text-[#4B3B33] placeholder-[#B08A7A] shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-[#FAD2C0] focus:outline-none focus:ring-2 focus:ring-[#F6A88E] transition"
          />
        </div>
      </div>

      {/* Notes List */}
      <div className="w-full max-w-6xl p-6 md:p-10">
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[20vh] text-[#B08A7A] relative">
              <img
                src={sticker}
                alt="sticker"
                className="w-80 "
              />
            <button
              onClick={() => setIsOpen(true)}
              className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-[#F6A88E] text-white w-12 h-12 rounded-full shadow-md hover:scale-105 transition-all flex items-center justify-center text-2xl"
            >
              <Plus className="w-7 h-7" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-4 justify-center">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={(n) => {
                    setEditNote(n);
                    setIsOpen(true);
                  }}
                  onDelete={handleDelete}
                />
              ))}
            </div>
            <button
              onClick={() => {
                setEditNote(null);
                setIsOpen(true);
              }}
              className="fixed bottom-6 right-6 bg-gradient-to-r from-[#F6A88E] to-[#FFD6BA] text-white p-4 rounded-full shadow-lg hover:scale-110 transition"
            >
              <Plus className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      <NoteForm
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        editNote={editNote}
      />
    </div>
  );
};

export default NoteList;
