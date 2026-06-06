import { useState } from "react";

export default function App() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, title: "Revise React Hooks" },
    { id: 2, title: "Complete internship assignment" }
  ]);

  function addTask(event) {
    event.preventDefault();

    if (taskText.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskText.trim()
    };

    setTasks([...tasks, newTask]);
    setTaskText("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main className="app">
      <section className="todo">
        <h1>Dynamic List App</h1>

        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Enter a task"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <span>{task.title}</span>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
