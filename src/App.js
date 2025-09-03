import { useMemo, useState } from "react";
import axios from "axios";
import "./App.css";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (searchTerm) => {
    if (!searchTerm) return;
    setLoading(true);
    setWeatherData(null);

    try {
      const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
      const isZip = /^\d{5}$/.test(searchTerm.trim());
      let lat, lon, placeLabel;

      if (isZip) {
        const { data } = await axios.get("https://api.openweathermap.org/geo/1.0/zip", {
          params: { zip: `${searchTerm},US`, appid: apiKey },
        });
        lat = data.lat; lon = data.lon;
        placeLabel = `${data.name}, ${data.country}`;
      } else {
        const { data } = await axios.get("https://api.openweathermap.org/geo/1.0/direct", {
          params: { q: searchTerm, limit: 1, appid: apiKey },
        });
        if (!Array.isArray(data) || !data.length) {
          alert("Location not found. Try city, state, ZIP, or a well-known landmark.");
          setLoading(false); 
          return;
        }
        const loc = data[0];
        lat = loc.lat; lon = loc.lon;
        placeLabel = `${loc.name}${loc.state ? ", " + loc.state : ""}, ${loc.country}`;
      }

      const forecastRes = await axios.get("https://api.openweathermap.org/data/2.5/forecast", {
        params: { lat, lon, units: "imperial", appid: apiKey },
      });
      const merged = { ...forecastRes.data, city: { ...forecastRes.data.city, name: placeLabel } };
      setWeatherData(merged);
    } catch (e) {
      console.error(e);
      alert("Error fetching weather. Double-check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  
  const current = useMemo(() => weatherData?.list?.[0], [weatherData]);
  const curIcon = current?.weather?.[0]?.icon
    ? `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`
    : null;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Weather</h1>
        </header>

        <SearchBar onSearch={fetchWeather} />

        {loading && (
          <p className="h2" aria-live="polite">
            Loading <span className="spinner" />
          </p>
        )}

        {!loading && weatherData && (
          <>
            {/* HERO */}
            {current && (
              <section className="hero" aria-label="Current conditions">
                <div className="hero-left">
                  {curIcon && (
                    <img
                      src={curIcon}
                      alt={current.weather[0].description}
                      width={72}
                      height={72}
                    />
                  )}
                  <div>
                    <div style={{ fontWeight: 800, marginBottom: 6 }}>
                      {weatherData.city.name}
                    </div>
                    <div className="hero-temp">{Math.round(current.main.temp)}°F</div>
                  </div>
                </div>
                <div className="hero-meta">
                  <div><strong>Feels like:</strong> {Math.round(current.main.feels_like)}°F</div>
                  <div><strong>Humidity:</strong> {current.main.humidity}%</div>
                  <div><strong>Wind:</strong> {Math.round(current.wind.speed)} mph</div>
                  <div style={{ textTransform: "capitalize" }}>
                    <strong>Sky:</strong> {current.weather?.[0]?.description}
                  </div>
                </div>
              </section>
            )}

            {/* FORECAST */}
            <WeatherDisplay data={weatherData} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
