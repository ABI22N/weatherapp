import { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import './App.css'

const API_KEY = "a49a66a410ac58b4e36036dba98d7020";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) throw new Error("Invalid City Name");

      const data = await response.json();
      setWeather(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Something went wrong");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (trimmed) fetchWeather(trimmed);
  };

  const effect = {
    background: 'rgba(226, 214, 214, 0.2)',
    borderRadius: '10px',
    padding: '10px 15px',
    margin: '8px 0',
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          background: 'linear-gradient(to bottom right, #0D47A1, #8E24AA)',
        }}
      >
        <Paper
          elevation={6}
          sx={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            color: '#FFFFFF',
            padding: 4,
            textAlign: 'center',
            width: { xs: '90%', sm: 500 }, 
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            mx: { xs: 2, sm: 0 }, 
            my: { xs: 2, sm: 0 }, 
          }}
        >
          <form onSubmit={handleSearch}>
            <h1 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)' }}>Know Your Weather</h1>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter City Name"
                style={{
                  padding: '12px',
                  border: 'none',
                  flex: 2,
                  borderTopLeftRadius: '5px',
                  borderBottomLeftRadius: '5px',
                  fontSize: '1rem',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '12px 20px',
                  flex: 1,
                  border: 'none',
                  background: 'linear-gradient(to right, #087aecff, #aa2489ff)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  borderTopRightRadius: '5px',
                  borderBottomRightRadius: '5px',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  border: '1px solid #fff',
                }}
                onMouseOver={(e) =>
                (e.target.style.background =
                  'linear-gradient(to right, #7B1FA2, #1976D2)')
                }
                onMouseOut={(e) =>
                (e.target.style.background =
                  'linear-gradient(to right, #1976D2, #8E24AA)')
                }
              >
                Search
              </button>
            </Box>
          </form>

          {error && <p style={{ color: "salmon", marginTop: 8 }}>{error}</p>}
          {loading && <p>Loading...</p>}

          {weather && (
            <>
              <Box>
                <h2>
                  {weather.name}, {weather.sys.country}
                </h2>
              </Box>

              <Box sx={effect}>
                <h1 style={{ fontSize: '4rem', margin: '20px 0' }}>
                  {Math.round(weather.main.temp)}°C
                </h1>
                <h3>{weather.weather[0].main}</h3>
                <p>feels like: {Math.round(weather.main.feels_like)}°C</p>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
                <p>Humidity: {weather.main.humidity}%</p>
                <p>Pressure: {weather.main.pressure} hPa</p>
                <p>Wind Speed: {weather.wind.speed} km/h</p>
              </Box>
            </>
          )}
        </Paper>
      </Box>
    </>
  );
}

export default App;
