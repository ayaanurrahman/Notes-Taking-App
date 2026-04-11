const express = require("express")
const notesModel = require("../models/notes.model")
const router = express.Router()
const authMiddleware = require("../middleware/auth.middleware")

// POST : Creating a note
router.post("/", authMiddleware,  async (req, res) => {
  try {
    const { title, description } = req.body

    const newNote = await notesModel.create({
      title,
      description,
      userId: req.userId,
    })

    res.status(201).json({
      message: "creation of notes successful",
      newNote,
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

// GET : Fetching notes (only the logged-in user's notes)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const allNotes = await notesModel.find({ userId: req.userId })

    res.status(200).json({
      message: "fetching of notes successful",
      allNotes,
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

// DELETE : Deleting a note
router.delete("/:id", authMiddleware,async (req, res) => {
  try {
    const deletedNote = await notesModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    })

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" })
    }

    res.status(200).json({
      message: "deletion of notes successful",
      deletedNote,
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

// PATCH : Updating a note
router.patch("/:id", authMiddleware,async (req, res) => {
  try {
    const { title, description } = req.body

    const updatedNote = await notesModel.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { title, description },
      { new: true }
    )

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" })
    }

    res.status(200).json({
      message: "updating of notes successful",
      updatedNote,
    })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

module.exports = router