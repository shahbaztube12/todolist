"use client";

import { useEffect, useState } from "react";
import NotesCard from "../components/notesCard";

type Note = {
  _id: string;
  title: string;
  content: string;
};

export default function Page() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  
  const addNote = async () => {
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    setTitle("");
    setContent("");
    fetchNotes();
  };

  // ✅ DELETE NOTE
  const deleteNote = async (id: string) => {
    await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });
    fetchNotes();
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Notes</h1>

      {/* ADD NOTE */}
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
        onClick={addNote}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Add Note
      </button>

      {/* NOTES LIST */}
      {notes.map((note) => (
        <NotesCard
          key={note._id}
          note={note}
          onDelete={deleteNote}
        />
      ))}
    </div>
  );
}
