import { describeWeather, dayName } from "../utils/weatherCodes";

function Forecast({ daily }) {
  return (
    <div className="forecast">
      {daily.time.map((date, i) => {
        const { icon, label } = describeWeather(daily.weather_code[i]);
        return (
          <div className="day" key={date} title={label}>
            <p>{i === 0 ? "Today" : dayName(date)}</p>
            <div className="day-icon">{icon}</div>
            <p>
              <strong>{Math.round(daily.temperature_2m_max[i])}°</strong>{" "}
              <span className="min">{Math.round(daily.temperature_2m_min[i])}°</span>
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default Forecast;
