import { connectDB } from "@/lib/db";
import Note from "@/app/models/notes.model";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { title, content } = await req.json();
  await connectDB();

  const note = await Note.findByIdAndUpdate(
    params.id,
    { title, content },
    { new: true }
  );

  return NextResponse.json(note);
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  await connectDB();
  await Note.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Deleted" });
}
