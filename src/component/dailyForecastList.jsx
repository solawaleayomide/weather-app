import DailyForecastCard from "./dailyForecastCard";
import { useWeather } from "../context/weatherContext";
import { DetermineIcon } from "./determineIcon";

function DailyForecastList() {
  const { weather } = useWeather();

  if (!weather) return null;

  const { temperature_2m_max: high, temperature_2m_min: low } = weather.daily;

  const dayLabels = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"];

  const forecast = dayLabels.map((day, i) => ({
    day,
    icon: DetermineIcon(high?.[i]),
    high: `${high?.[i]?.toFixed(0) ?? "--"}`,
    low: `${low?.[i]?.toFixed(0) ?? "--"}`,
  }));

  return (
    <div className="mt-6">
      <h3 className="text-neutral-200 mb-3">Daily forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
        {forecast.map((f) => (
          <DailyForecastCard key={f.day} {...f} />
        ))}
      </div>
    </div>
  );
}

export default DailyForecastList;
