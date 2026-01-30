import { useState } from "react";
import Header from "../Header/Header";
import Searchbar from "../Searchbar/SearchBar";
import WeatherCard from "../Weathercard/WeatherCard";
import axios from "axios";

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (place) => {
    if (!place) return;

    setLoading(true);

    try {
      const res = await axios.get(
        "https://api.open-meteo.com/v1/forecast",
        {
          params: {
            latitude: place.latitude,
            longitude: place.longitude,
            current_weather: true,
          },
        }
      );

      setWeather({
        name: place.name,
        country: place.country,
        temp: res.data.current_weather.temperature,
        wind: res.data.current_weather.windspeed,
      });
    } catch (error) {
      console.error("Weather fetch failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <Searchbar onPlaceSelect={fetchWeather} />

      {loading && (
        <p style={{ textAlign: "center" }}>
          Loading weather...
        </p>
      )}

      {weather && <WeatherCard weather={weather} />}
    </>
  );
};

export default Home;
