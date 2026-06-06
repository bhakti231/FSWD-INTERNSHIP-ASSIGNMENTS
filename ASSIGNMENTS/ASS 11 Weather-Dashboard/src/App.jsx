import { useEffect, useState } from "react";
import axios from "axios";

const cities = {
  Mumbai: { latitude: 19.076, longitude: 72.8777 },
  Delhi: { latitude: 28.6139, longitude: 77.209 },
  Pune: { latitude: 18.5204, longitude: 73.8567 },
  Bengaluru: { latitude: 12.9716, longitude: 77.5946 }
};

export default function App() {
  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        setError("");
        const { latitude, longitude } = cities[city];
        const response = await axios.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );
        setWeather(response.data.current);
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  return (
    <main className="app">
      <section className="dashboard">
        <h1>Weather Dashboard</h1>
        <select value={city} onChange={(event) => setCity(event.target.value)}>
          {Object.keys(cities).map((cityName) => (
            <option key={cityName}>{cityName}</option>
          ))}
        </select>

        {loading && <p className="info">Loading weather details...</p>}
        {error && <p className="error">{error}</p>}

        {weather && !loading && (
          <div className="weather-card">
            <h2>{city}</h2>
            <p>Temperature: {weather.temperature_2m} C</p>
            <p>Humidity: {weather.relative_humidity_2m}%</p>
            <p>Wind Speed: {weather.wind_speed_10m} km/h</p>
          </div>
        )}
      </section>
    </main>
  );
}
