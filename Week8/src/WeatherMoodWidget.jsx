import { useState, useEffect } from "react";

import Sunny from "./Sunny.png";
import Rainy from "./Rainy.png";
import Cloudy from "./Cloudy.png";

function WeatherMoodWidget({ weather = "Sunny" }) {
  const [image, setImage] = useState(Sunny);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const weatherImages = {
      Sunny,
      Rainy,
      Cloudy,
    };

    setImage(weatherImages[weather] || Sunny);
  }, [weather]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="weather-card">
      <h2>My Mood Weather Widget</h2>

      <p className="weather-condition">
        Today's Weather: <strong>{weather}</strong>
      </p>

      <div className="weather-image">
        <img src={image} alt={weather} />
      </div>

      <button type="button" className="mood-button" onClick={handleClick}>
        I like this weather!
      </button>

      <div className="mood-counter">
        <p>My Mood Count</p>
        <span>{count}</span>
      </div>
    </div>
  );
}

export default WeatherMoodWidget;
