import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  notes: JSON.parse(localStorage.getItem("notes")) || [],
  searchTag: "",
};

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state, action) => {
      state.notes.push(action.payload);
      localStorage.setItem("notes", JSON.stringify(state.notes));
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
      localStorage.setItem("notes", JSON.stringify(state.notes));
    },
    updateNote: (state, action) => {
      const idx = state.notes.findIndex((n) => n.id === action.payload.id);
      if (idx !== -1) state.notes[idx] = action.payload;
      localStorage.setItem("notes", JSON.stringify(state.notes));
    },
    setSearchTag: (state, action) => {
      state.searchTag = action.payload;
    },
  },
});

export const { addNote, deleteNote, updateNote, setSearchTag } = notesSlice.actions;
export default notesSlice.reducer;
