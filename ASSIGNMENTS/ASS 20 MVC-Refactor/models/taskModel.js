let tasks = [
  { id: 1, title: "Create model", completed: true },
  { id: 2, title: "Create controller", completed: false }
];

function getAllTasks() {
  return tasks;
}

function getTaskById(id) {
  return tasks.find((task) => task.id === Number(id));
}

function createTask(title) {
  const task = { id: Date.now(), title, completed: false };
  tasks.push(task);
  return task;
}

function updateTask(id, data) {
  const task = getTaskById(id);

  if (!task) {
    return null;
  }

  task.title = data.title ?? task.title;
  task.completed = data.completed ?? task.completed;
  return task;
}

function deleteTask(id) {
  const oldLength = tasks.length;
  tasks = tasks.filter((task) => task.id !== Number(id));
  return tasks.length !== oldLength;
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
