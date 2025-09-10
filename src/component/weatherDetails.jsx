function WeatherDetails({ icon, temp }) {
  return (
    <div className="flex items-center md:pr-0">
      <img src={icon} alt="Sunny" className="w-20 h-20" />
      <p className="text-6xl font-semiboldItalic">{temp}°</p>
    </div>
  );
}

export default WeatherDetails;
