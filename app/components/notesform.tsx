"use client";

import { useState } from "react";

interface NotesFormProps {
  refresh: () => void;
}

export default function NotesForm({ refresh }: NotesFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const createNote = async () => {
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (!res.ok) throw new Error("Failed to create note");
      setTitle("");
      setContent("");
      refresh();
    } catch (error) {
      console.error("Error creating note:", error);
      alert("Failed to create note. Please try again.");
    }
  };

  return (
    <div className="mb-4">
      <input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="border p-2 w-full mb-2"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={createNote}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Add Note
      </button>
    </div>
  );
}
