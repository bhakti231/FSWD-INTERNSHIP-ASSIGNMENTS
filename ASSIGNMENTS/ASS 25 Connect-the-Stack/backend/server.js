const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5010;

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: "Connect React to Express", completed: true },
  { id: 2, title: "Display API data", completed: false }
];

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const task = {
    id: Date.now(),
    title,
    completed: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.completed = req.body.completed ?? task.completed;
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  tasks = tasks.filter((item) => item.id !== Number(req.params.id));
  res.json({ message: "Task deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Backend API is running on http://localhost:${PORT}`);
});
