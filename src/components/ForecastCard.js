function ForecastCard({ forecast }) {
  const { dt_txt, main, weather, wind } = forecast;
  const w = weather?.[0];
  const icon = w?.icon ? `https://openweathermap.org/img/wn/${w.icon}@2x.png` : null;

  return (
    <article className="card">
      <div className="card-time">{new Date(dt_txt).toLocaleString()}</div>
      <div className="card-top">
        {icon && <img src={icon} alt={w?.description || "weather icon"} width={56} height={56} />}
        <div className="card-temp">{Math.round(main.temp)}°F</div>
      </div>
      <div className="card-meta">
        <div><strong>Feels:</strong> {Math.round(main.feels_like)}°F</div>
        <div><strong>Humidity:</strong> {main.humidity}%</div>
        <div><strong>Wind:</strong> {Math.round(wind.speed)} mph</div>
        <div style={{ gridColumn: "1 / -1", textTransform: "capitalize", fontStyle: "italic" }}>
          {w?.description}
        </div>
      </div>
    </article>
  );
}
export default ForecastCard;
