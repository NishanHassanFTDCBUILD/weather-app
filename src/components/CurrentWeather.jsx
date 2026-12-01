import { describeWeather } from "../utils/weatherCodes";

function CurrentWeather({ place, current, unit }) {
  const { label, icon } = describeWeather(current.weather_code);

  return (
    <div className="current">
      <h2>
        {place.name}, {place.country}
      </h2>
      <div className="big-icon">{icon}</div>
      <div className="temp">
        {Math.round(current.temperature_2m)}°{unit}
      </div>
      <p className="label">{label}</p>

      <div className="details">
        <div>
          <span>Feels like</span>
          <strong>
            {Math.round(current.apparent_temperature)}°{unit}
          </strong>
        </div>
        <div>
          <span>Humidity</span>
          <strong>{current.relative_humidity_2m}%</strong>
        </div>
        <div>
          <span>Wind</span>
          <strong>{current.wind_speed_10m} km/h</strong>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
