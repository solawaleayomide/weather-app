function WeatherHeader({ city, date }) {
  return (
    <div className="flex-1">
      <h1 className="text-2xl font-bold">{city}</h1>
      <p className="text-[12px] text-neutral-200">{date}</p>
    </div>
  );
}

export default WeatherHeader;
