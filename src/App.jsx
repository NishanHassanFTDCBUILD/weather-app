import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import RecentSearches from "./components/RecentSearches";
import { getCoordinates, getWeather } from "./api/weather";

function App() {
  const [city, setCity] = useState("London");
  const [unit, setUnit] = useState("C");
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [recent, setRecent] = useState(() => {
    const saved = localStorage.getItem("recentCities");
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch weather whenever the city or unit changes
  useEffect(() => {
    let ignore = false; // stops an old request from overwriting a newer one

    async function loadWeather() {
      try {
        const coords = await getCoordinates(city);
        const data = await getWeather(coords.lat, coords.lon, unit);
        if (ignore) return;
        setPlace(coords);
        setWeather(data);
        setError("");
        setRecent((prev) => {
          const updated = [coords.name, ...prev.filter((c) => c !== coords.name)].slice(0, 5);
          localStorage.setItem("recentCities", JSON.stringify(updated));
          return updated;
        });
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadWeather();
    return () => {
      ignore = true;
    };
  }, [city, unit]);

  function handleSearch(newCity) {
    if (newCity === city) return;
    setLoading(true);
    setError("");
    setCity(newCity);
  }

  function toggleUnit() {
    setLoading(true);
    setUnit(unit === "C" ? "F" : "C");
  }

  return (
    <div className="app">
      <header>
        <h1>🌤️ Weather App</h1>
        <button className="unit-btn" onClick={toggleUnit}>
          Show °{unit === "C" ? "F" : "C"}
        </button>
      </header>

      <SearchBar onSearch={handleSearch} />
      <RecentSearches cities={recent} onSelect={handleSearch} />

      {loading && <div className="loader">Loading weather…</div>}

      {!loading && error && <div className="error">⚠️ {error}</div>}

      {!loading && !error && weather && place && (
        <>
          <CurrentWeather place={place} current={weather.current} unit={unit} />
          <h3>5-day forecast</h3>
          <Forecast daily={weather.daily} />
        </>
      )}
    </div>
  );
}

export default App;
