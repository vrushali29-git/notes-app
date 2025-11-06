import React from "react";
import ReactMarkdown from "react-markdown";
import { Tag, Edit2, Trash2 } from "lucide-react";

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="relative bg-gradient-to-br from-[#FFF1E6] via-[#FFECE1] to-[#FFD9C7] rounded-3xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.12)] transition-all hover:scale-[1.03] w-full max-w-sm mx-auto border border-[#FFE0CC]">
      {/* Title */}
      <h3 className="text-xl font-semibold text-[#4B3B33] mb-2 tracking-wide">
        <ReactMarkdown
          components={{
            h1: "span",
            h2: "span",
            h3: "span",
            strong: "strong",
            em: "em",
          }}
        >
          {note.title}
        </ReactMarkdown>
      </h3>

      {/* Body */}
      <p className="text-sm text-[#5C4A42] mb-4 leading-relaxed">
        {note.body}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {note.tags.map((tag, idx) => (
          <span
            key={idx}
            className="flex items-center gap-1 text-xs bg-[#FFF6F2]/90 text-[#4B3B33] px-2 py-1 rounded-full border border-[#FBD8C4]"
          >
            <Tag size={12} /> {tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => onEdit(note)}
          className="p-2 rounded-full bg-gradient-to-r from-[#F6A88E] to-[#F8C3A8] text-white shadow hover:opacity-90 transition"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={() => onDelete(note.id)}
          className="p-2 rounded-full bg-[#FFE3D6] text-[#C54B32] shadow hover:bg-[#FFD3C3] transition"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
