const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Task = require("../models/Task");

// GET all tasks for user
router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ user: req.userId });
  res.json(tasks);
});

// POST new task
router.post("/", auth, async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });

  const task = await Task.create({ title, user: req.userId });
  res.status(201).json(task);
});

// PATCH update task
router.patch("/:id", auth, async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    req.body,
    { new: true }
  );

  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// DELETE task
router.delete("/:id", auth, async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.userId,
  });
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json({ message: "Task deleted successfully" });
});

module.exports = router;
