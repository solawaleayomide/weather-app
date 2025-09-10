import { createContext, useContext, useEffect, useState } from "react";
import { getGeoData } from "../service/getGeoData";
import { getWeatherData } from "../service/getWeatherData";
import { formatTime } from "../helper/formatTime";
import { forCurentDrowdownDay } from "../helper/date";
import { DetermineIcon } from "../component/determineIcon";

// Create the context
const WeatherContext = createContext();

// Context provider 😒😂😒
export function WeatherProvider({ children }) {
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [temp, setTemp] = useState("Celsius");
  const [wind, setWind] = useState("km/h");
  const [precp, setPrecp] = useState("Millimeters");

  useEffect(() => {
    if (!place) return;

    async function fetchWeather() {
      setLoading(true);

      try {
        setError(null);

        // get lat/lon
        const { lat, lon, name, country } = await getGeoData(place);

        // get weather data
        const raw = await getWeatherData(lat, lon);

        const hourlyTime = raw.hourly.time;
        const hourlyTemp = raw.hourly.temperature_2m;

        const mixedData = hourlyTime.map((time, index) => {
          const [datePart, timePart] = time.split("T");

          return {
            time: formatTime(timePart),
            day: forCurentDrowdownDay(datePart),
            // date: datePart,
            temp: hourlyTemp[index].toFixed(0),
            icon: DetermineIcon(hourlyTemp[index].toFixed(0)),
          };
        });

        const groupedData = mixedData.reduce((acc, item) => {
          if (!acc[item.day]) acc[item.day] = [];
          acc[item.day].push(item);
          return acc;
        }, {});
        console.log(groupedData);

        // share data for ui
        const currentWeather = {
          city: name,
          country,
          temp: raw.current_weather.temperature,
          wind: raw.current_weather.windspeed,
          feelsLike: raw.hourly.apparent_temperature[0],
          humidity: raw.hourly.relativehumidity_2m[0],
          precipitation: raw.hourly.precipitation[0],
        };

        setWeather({
          current: currentWeather,
          daily: raw.daily,
          hourly: groupedData,
        });
      } catch (err) {
        console.error("Failed to fetch weather:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [place]);

  return (
    <WeatherContext.Provider
      value={{
        weather,
        loading,
        error,
        setPlace,
        temp,
        setTemp,
        wind,
        setWind,
        precp,
        setPrecp,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

// Custom hook
export function useWeather() {
  return useContext(WeatherContext);
}
