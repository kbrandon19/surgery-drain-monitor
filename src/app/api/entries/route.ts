import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "entries.json");

// Ensure the data directory and file exist
async function ensureFile() {
  const dir = path.join(process.cwd(), "data");
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify([]));
  }
}

// GET — load entries
export async function GET() {
  await ensureFile();
  const raw = await fs.readFile(filePath, "utf-8");
  return NextResponse.json(JSON.parse(raw));
}

// POST — append a new entry
export async function POST(req: Request) {
  await ensureFile();
  const entry = await req.json();
  const raw = await fs.readFile(filePath, "utf-8");
  const entries = JSON.parse(raw);
  entries.push(entry);
  entries.sort((a: { date: string }, b: { date: string }) =>
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  await fs.writeFile(filePath, JSON.stringify(entries, null, 2));
  return NextResponse.json({ ok: true });
}

// DELETE — reset (wipe the file)
export async function DELETE() {
  await ensureFile();
  await fs.writeFile(filePath, JSON.stringify([]));
  return NextResponse.json({ ok: true });
}