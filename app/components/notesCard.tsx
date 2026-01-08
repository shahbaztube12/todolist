"use client";

import { useState } from "react";

type Note = {
  _id: string;
  title: string;
  content: string;
};

export default function NotesCard({
  note,
  onDelete,
  refresh,
}: {
  note: Note;
  onDelete: (id: string) => void;
  refresh: () => void;
}) {
  const [isEdit, setIsEdit] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  // ✅ UPDATE NOTE
  const updateNote = async () => {
    try {
      const res = await fetch(`/api/notes/${note._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (!res.ok) throw new Error("Failed to update note");
      setIsEdit(false);
      refresh();
    } catch (error) {
      console.error("Error updating note:", error);
      alert("Failed to update note. Please try again.");
    }
  };

  return (
    <div className="border p-3 rounded mb-3">
      {isEdit ? (
        <>
          <input
            className="border p-1 w-full mb-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="border p-1 w-full"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </>
      ) : (
        <>
          <h2 className="font-semibold">{note.title}</h2>
          <p>{note.content}</p>
        </>
      )}

      <div className="flex gap-2 mt-2">
        {isEdit ? (
          <button
            onClick={updateNote}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => onDelete(note._id)}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
