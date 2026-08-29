const express = require("express");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// In-memory notes data
let notes = [
  {
    id: 1,
    title: "Learn Node.js",
    content: "Learn the basics of Node.js and Express.js"
  },
  {
    id: 2,
    title: "Build REST API",
    content: "Create a CRUD API using Express.js"
  }
];

// GET - API status
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Notes API is running successfully"
  });
});

// GET - All notes
app.get("/api/notes", (req, res) => {
  res.status(200).json(notes);
});

// GET - Single note
app.get("/api/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const note = notes.find((note) => note.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found"
    });
  }

  res.status(200).json(note);
});

// POST - Create a new note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  // Input validation
  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required"
    });
  }

  const newNote = {
    id: notes.length > 0 ? notes[notes.length - 1].id + 1 : 1,
    title: title.trim(),
    content: content.trim()
  };

  notes.push(newNote);

  res.status(201).json({
    message: "Note created successfully",
    note: newNote
  });
});

// PUT - Update a note
app.put("/api/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const note = notes.find((note) => note.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found"
    });
  }

  const { title, content } = req.body;

  // Input validation
  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required"
    });
  }

  note.title = title.trim();
  note.content = content.trim();

  res.status(200).json({
    message: "Note updated successfully",
    note: note
  });
});

// DELETE - Delete a note
app.delete("/api/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found"
    });
  }

  const deletedNote = notes.splice(noteIndex, 1);

  res.status(200).json({
    message: "Note deleted successfully",
    note: deletedNote[0]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});