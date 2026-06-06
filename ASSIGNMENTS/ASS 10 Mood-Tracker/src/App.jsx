import { useState } from "react";

const moods = [
  { name: "Happy", color: "#fff4c2", message: "Keep smiling and spread the energy." },
  { name: "Calm", color: "#d7f9f1", message: "A peaceful day is a productive day." },
  { name: "Focused", color: "#e0e7ff", message: "Great mood for completing important work." },
  { name: "Tired", color: "#f1f5f9", message: "Take a short break and drink water." }
];

export default function App() {
  const [selectedMood, setSelectedMood] = useState(moods[0]);

  return (
    <main className="app" style={{ backgroundColor: selectedMood.color }}>
      <section className="tracker">
        <h1>Mood Tracker</h1>
        <p>Select your current mood and watch the UI update using useState.</p>

        <div className="buttons">
          {moods.map((mood) => (
            <button
              key={mood.name}
              className={selectedMood.name === mood.name ? "active" : ""}
              onClick={() => setSelectedMood(mood)}
            >
              {mood.name}
            </button>
          ))}
        </div>

        <div className="result">
          <h2>{selectedMood.name}</h2>
          <p>{selectedMood.message}</p>
        </div>
      </section>
    </main>
  );
}
