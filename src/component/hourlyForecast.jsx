import { useEffect, useState } from "react";
import DaysCard from "./daysCard";

import HourCard from "./hourCard";
import { useWeather } from "../context/weatherContext";
import Spinner from "./spinner";

function HourlyForecast() {
  const { weather, loading } = useWeather();

  const [open, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);

  const hourly = weather?.hourly || {};
  console.log(hourly[2]);
  const days = Object.keys(hourly);
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const hours = selectedDay ? hourly[selectedDay] : [];
  console.log(hours);

  useEffect(() => {
    if (!selectedDay) {
      setSelectedDay(days.includes(today) ? today : days[0]);
    }
  }, [days, today, selectedDay]);

  if (!weather) return null;

  return (
    <div className="font-sans rounded-lg bg-neutral-800 text-neutral-0 px-5 py-3 lg:w-1/4 flex flex-col gap-4">
      {loading ? (
        <div></div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">Hourly forecast</h2>

            <DaysCard
              setOpen={setOpen}
              open={open}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              days={days}
            />
          </div>
          <HourCard hours={hours} />
        </>
      )}
    </div>
  );
}

export default HourlyForecast;
