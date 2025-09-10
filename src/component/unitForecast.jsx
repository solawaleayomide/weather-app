import { useWeather } from "../context/weatherContext";

function UnitForecast({ unit, weatherType }) {
  const { loading } = useWeather();

  return (
    <div className="font-sans rounded-lg bg-neutral-800 text-neutral-0 p-3 flex flex-col gap-7 border border-neutral-700">
      <h2 className="text-neutral-300 text-sm">{weatherType}</h2>
      {loading ? <p>-</p> : <p className="text-2xl">{unit}</p>}
    </div>
  );
}

export default UnitForecast;
