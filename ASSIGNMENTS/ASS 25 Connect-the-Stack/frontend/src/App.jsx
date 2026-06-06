import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5010/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (err) {
      setError("Backend API is not reachable. Start the backend server first.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();

    if (title.trim() === "") {
      return;
    }

    const response = await axios.post(API_URL, { title });
    setTasks([...tasks, response.data]);
    setTitle("");
  }

  async function toggleTask(task) {
    const response = await axios.patch(`${API_URL}/${task.id}`, {
      completed: !task.completed
    });
    const updatedTask = response.data;
    setTasks(tasks.map((item) => (item.id === updatedTask.id ? updatedTask : item)));
  }

  async function deleteTask(id) {
    await axios.delete(`${API_URL}/${id}`);
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main className="app">
      <section className="panel">
        <h1>Connect the Stack</h1>
        <p>React frontend communicating with a Node and Express backend API.</p>

        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="New task"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {loading && <p className="info">Loading tasks...</p>}
        {error && <p className="error">{error}</p>}

        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task)}
                />
                <span className={task.completed ? "done" : ""}>{task.title}</span>
              </label>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
