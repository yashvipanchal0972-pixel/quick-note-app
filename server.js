const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, "data");
const NOTES_FILE = path.join(DATA_DIR, "notes.json");

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

async function readNotes() {
  try {
    const content = await fs.readFile(NOTES_FILE, "utf8");
    const notes = JSON.parse(content);
    return Array.isArray(notes) ? notes : [];
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeNotes(notes) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const temporaryFile = `${NOTES_FILE}.tmp`;
  await fs.writeFile(temporaryFile, JSON.stringify(notes, null, 2), "utf8");
  await fs.rename(temporaryFile, NOTES_FILE);
}

// GET /notes — return every saved note
app.get("/notes", async (_req, res) => {
  try {
    const notes = await readNotes();
    notes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(notes);
  } catch (error) {
    console.error("Could not read notes:", error);
    res.status(500).json({ error: "Could not load notes." });
  }
});

// POST /notes — create a note
app.post("/notes", async (req, res) => {
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  const content = typeof req.body.content === "string" ? req.body.content.trim() : "";

  if (!title || !content) {
    return res.status(400).json({ error: "Please provide both a title and note." });
  }
  if (title.length > 80 || content.length > 5000) {
    return res.status(400).json({ error: "Title must be under 80 characters and note under 5,000 characters." });
  }

  try {
    const notes = await readNotes();
    const note = {
      id: crypto.randomUUID(),
      title,
      content,
      createdAt: new Date().toISOString()
    };
    notes.push(note);
    await writeNotes(notes);
    res.status(201).json(note);
  } catch (error) {
    console.error("Could not save note:", error);
    res.status(500).json({ error: "Could not save your note." });
  }
});

// DELETE /notes/:id — delete one note
app.delete("/notes/:id", async (req, res) => {
  try {
    const notes = await readNotes();
    const remainingNotes = notes.filter(note => note.id !== req.params.id);
    if (remainingNotes.length === notes.length) {
      return res.status(404).json({ error: "Note not found." });
    }
    await writeNotes(remainingNotes);
    res.json({ message: "Note deleted successfully." });
  } catch (error) {
    console.error("Could not delete note:", error);
    res.status(500).json({ error: "Could not delete note." });
  }
});

// Friendly JSON response for unknown API routes
app.use("/notes", (_req, res) => res.status(404).json({ error: "API route not found." }));

app.listen(PORT, () => {
  console.log(`QuickNote is running at http://localhost:${PORT}`);
});