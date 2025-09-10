import { useWeather } from "../context/weatherContext";
import { forCurrentDay } from "../helper/date";
import getUnitForcastData from "../helper/getUnitForcastData";
import { toFahrenheit } from "../helper/unitConversion";
import DailyForecast from "./dailyForecastList";
import { DetermineIcon } from "./determineIcon";
import Spinner from "./spinner";
import UnitForecast from "./unitForecast";
import WeatherDetails from "./weatherDetails";
import WeatherHeader from "./weatherHeader";
import bgToday from "/bg-today-large.svg";

function CurrentWeather() {
  const { weather, loading, error, temp, precp, wind } = useWeather();

  if (!weather) return;

  const { current } = weather;
  console.log(current);

  const temperature =
    temp === "Celsius"
      ? `${weather?.current.temp?.toFixed(0) ?? "--"}`
      : `${toFahrenheit(weather?.current.temp ?? 0).toFixed(0)}`;

  const unitForecastData = getUnitForcastData(current, temp, wind, precp);

  return (
    <div className="w-full lg:w-3/4 flex flex-col gap-6  ">
      <div className="relative">
        <img
          src={bgToday}
          alt="Current Weather bg"
          className="w-full h-60 object-cover rounded-lg"
        />

        <div className="absolute inset-0 flex justify-between items-center px-4 md:px-8 text-white">
          {loading ? (
            <Spinner />
          ) : (
            <>
              <WeatherHeader
                city={`${weather?.current.city}, ${weather?.current.country}`}
                date={forCurrentDay()}
              />
              <WeatherDetails
                icon={DetermineIcon(weather?.current.temp?.toFixed(0))}
                temp={temperature}
              />
            </>
          )}
          {error && <div>{error}</div>}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {unitForecastData.map((item, index) => (
          <UnitForecast key={index} {...item} />
        ))}
      </div>

      <DailyForecast />
    </div>
  );
}

export default CurrentWeather;
