const Task = require("../models/taskModel");

function getTasks(req, res) {
  res.json(Task.getAllTasks());
}

function getTask(req, res) {
  const task = Task.getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
}

function createTask(req, res) {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const task = Task.createTask(title);
  res.status(201).json(task);
}

function updateTask(req, res) {
  const task = Task.updateTask(req.params.id, req.body);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
}

function deleteTask(req, res) {
  const deleted = Task.deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Task deleted successfully" });
}

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
};
