import { useWeather } from "../context/weatherContext";
import { toFahrenheit } from "../helper/unitConversion";

function HourCard({ hours }) {
  const { temp } = useWeather();

  return (
    <div className="h-[500px] overflow-auto custom-scroll md:pr-2">
      <div className="flex flex-col gap-2 ">
        {hours.map((hour) => (
          <div
            key={hour.time}
            className="py-5 px-4 rounded-md bg-neutral-700 shadow-lg flex justify-between items-center"
          >
            <div className="flex items-center gap-2">
              <img src={hour.icon} alt="" className="h-6 w-6" />

              <span className="text-sm">{hour.time}</span>
            </div>
            <span className="text-sm font-medium">
              {temp === "Celsius"
                ? hour.temp
                : toFahrenheit(hour.temp).toFixed(0)}{" "}
              °
            </span>
            {/* <span className="text-sm font-medium">{hour.temperature}°C</span> */}
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourCard;
