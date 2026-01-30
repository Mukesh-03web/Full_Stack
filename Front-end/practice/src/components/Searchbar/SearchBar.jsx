import { useState, useEffect } from "react";
import axios from "axios";
import "./SearchBar.css";

const Searchbar = ({ onPlaceSelect }) => {
  const [userInput, setUserInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [isSuggestionSelected, setIsSuggestionSelected] = useState(false);

  useEffect(() => {
    if (isSuggestionSelected) return;

    if (userInput.length < 2) {
      setSuggestions([]);
      return;
    }

    const fetchSuggestions = async () => {
      try {
        const res = await axios.get(
          "https://geocoding-api.open-meteo.com/v1/search",
          {
            params: { name: userInput, count: 4 },
          }
        );
        setSuggestions(res.data.results || []);
      } catch (error) {
        console.error("Suggestion fetch error", error);
      }
    };

    fetchSuggestions();
  }, [userInput, isSuggestionSelected]);

  const handleSearch = () => {
    if (!selectedPlace) return;

    // 🔑 send selected place to Home
    onPlaceSelect(selectedPlace);
  };

  const handleInputChange = (e) => {
    setUserInput(e.target.value);
    setIsSuggestionSelected(false);
    setSelectedPlace(null);
  };

  const handleSuggestionClick = (place) => {
    setUserInput(place.name);
    setSelectedPlace(place);
    setSuggestions([]);
    setIsSuggestionSelected(true);
  };

  return (
    <div className="form-container">
      <input
        className="input"
        placeholder="Search city"
        value={userInput}
        onChange={handleInputChange}
      />

      <button
        className="btn"
        onClick={handleSearch}
        disabled={!selectedPlace}
      >
        Search
      </button>

      {suggestions.length > 0 && !isSuggestionSelected && (
        <ul className="suggestions">
          {suggestions.map((place) => (
            <li
              key={place.id}
              onClick={() => handleSuggestionClick(place)}
            >
              {place.name}, {place.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Searchbar;
