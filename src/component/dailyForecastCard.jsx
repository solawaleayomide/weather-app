import { useWeather } from "../context/weatherContext";
import { toFahrenheit } from "../helper/unitConversion";

function DailyForecastCard({ day, icon, high, low }) {
  const { loading, temp } = useWeather();

  const displayHigh = temp === "Celsius" ? high : toFahrenheit(high).toFixed(0);
  const displayLow = temp === "Celsius" ? low : toFahrenheit(low).toFixed(0);

  return (
    <div className="bg-neutral-800 rounded-lg py-3 px-8 md:px-6 flex flex-col items-center text-neutral-100 hover:bg-neutral-700 transition min-h-[120px]">
      {loading ? (
        <div></div>
      ) : (
        <>
          <p className="text-sm font-medium">{day}</p>
          <img src={icon} alt={`${day} weather`} className="w-10 h-10 my-2" />

          <div className="flex justify-between items-center w-full">
            <p className="text-sm font-semibold">{displayHigh}°</p>
            <p className="text-xs text-neutral-400">{displayLow}°</p>
          </div>
        </>
      )}
    </div>
  );
}

export default DailyForecastCard;
