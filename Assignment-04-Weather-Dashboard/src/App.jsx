
import { useState, useEffect } from 'react';
import './App.css';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [city, setCity] = useState('Kolkata');
  const [search, setSearch] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchWeather() {
      if (!API_KEY) {
        setError('Please add your OpenWeatherMap API key.');
        return;
      }

      setLoading(true);
      setError('');
      setWeather(null);

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
          throw new Error('City not found. Please try again.');
        }

        const data = await response.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  function handleSearch(e) {
    e.preventDefault();

    if (search.trim()) {
      setCity(search.trim());
      setSearch('');
    }
  }

  function formatTime(timestamp) {
    return new Date(timestamp * 1000).toLocaleTimeString(
      'en-IN',
      { hour: '2-digit', minute: '2-digit' }
    );
  }

  return (
    <div className="app">
      <header>
        <h1>Weather Dashboard</h1>
        <p>Check the weather around the world</p>
      </header>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Enter city name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <h2 className="message">Loading weather...</h2>}

      {error && <h2 className="error">{error}</h2>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />

          <h1>{Math.round(weather.main.temp)}°C</h1>
          <p className="description">
            {weather.weather[0].description}
          </p>

          <div className="weather-details">
            <div>
              <h3>Humidity</h3>
              <p>{weather.main.humidity}%</p>
            </div>

            <div>
              <h3>Wind Speed</h3>
              <p>{weather.wind.speed} m/s</p>
            </div>

            <div>
              <h3>Sunrise</h3>
              <p>{formatTime(weather.sys.sunrise)}</p>
            </div>

            <div>
              <h3>Sunset</h3>
              <p>{formatTime(weather.sys.sunset)}</p>
            </div>
          </div>
        </div>
      )}

      <footer>
        <p>Weather data powered by OpenWeatherMap</p>
      </footer>
    </div>
  );
}

export default App;
