const express = require("express");
const { body, validationResult } = require("express-validator");

const app = express();
const PORT = 5002;

app.use(express.json());

let tasks = [
  { id: 1, title: "Learn Express", completed: false },
  { id: 2, title: "Test API in Postman", completed: false }
];

function handleValidation(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  next();
}

app.post(
  "/tasks",
  body("title").notEmpty().withMessage("Title is required"),
  handleValidation,
  (req, res) => {
  const { title } = req.body;

  const newTask = {
    id: Date.now(),
    title,
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

app.put("/tasks/:id", (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.title = req.body.title ?? task.title;
  task.completed = req.body.completed ?? task.completed;
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter((item) => item.id !== Number(req.params.id));
  res.json({ message: "Task deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Task API is running on http://localhost:${PORT}`);
});
