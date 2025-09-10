import { toFahrenheit, toInches, toMph } from "./unitConversion";

function getUnitForcastData(current, temp, wind, precp) {
  return [
    {
      weatherType: "Feels Like",
      unit:
        temp === "Celsius"
          ? `${current?.feelsLike?.toFixed(0) ?? "--"} °`
          : `${toFahrenheit(current?.feelsLike ?? 0).toFixed(0)} °`,
    },
    {
      weatherType: "Humidity",
      unit: `${current?.humidity ?? "--"} %`,
    },
    {
      weatherType: "Wind",
      unit:
        wind === "km/h"
          ? `${current?.wind?.toFixed(0) ?? "--"} km/h`
          : `${toMph(current?.wind ?? 0).toFixed(0)} mph`,
    },
    {
      weatherType: "Precipitation",
      unit:
        precp === "Millimeters"
          ? `${current?.precipitation?.toFixed(0) ?? "--"} mm`
          : `${toInches(current.precipitation ?? 0).toFixed(0)} in`,
    },
  ];
}

export default getUnitForcastData;
