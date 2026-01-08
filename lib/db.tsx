import mongoose from "mongoose";

const mongoUrl =
  "mongodb+srv://shahbaztube9654_db_user:roBflL1HbKCJMIsD@cluster0.haoowg8.mongodb.net/?appName=Cluster0";

const MONGODB_URI = process.env.MONGODB_URI || mongoUrl;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

// 🔹 Global cache (Next.js hot reload fix)
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      dbName: "notesDB",
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
