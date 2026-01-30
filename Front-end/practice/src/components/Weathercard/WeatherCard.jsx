import "./WeatherCard.css";

const WeatherCard = ({ weather }) => {
  if (!weather) return <p>No data yet</p>;

  return (
    <div className="weather-card">
      <h2>{weather.city}</h2>
      <p>Temperature: {weather.temp}°C</p>
      <p>Wind Speed: {weather.wind} km/h</p>
    </div>
  );
};

export default WeatherCard;
