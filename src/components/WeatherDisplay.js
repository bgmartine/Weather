import ForecastCard from "./ForecastCard";

function WeatherDisplay({ data }) {
  const { city, list } = data;

  return (
    <section>
      <h2 className="h2">Next hours — {city.name}</h2>
      <div className="forecast-row">
        {list.slice(0, 8).map((forecast, idx) => ( /* ~24 hours (3h steps) */
          <ForecastCard key={idx} forecast={forecast} />
        ))}
      </div>
    </section>
  );
}
export default WeatherDisplay;
