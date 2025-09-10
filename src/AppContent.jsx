import Header from "./component/header";
import SearchBar from "./component/searchBar";
import CurrentWeather from "./component/currentWeather";
import HourlyForecast from "./component/hourlyForecast";
import { useWeather } from "./context/weatherContext";
import ErrorScreen from "./component/errorScreen";

function AppContent() {
  const { error } = useWeather();

  return (
    <div className="bg-neutral-900 min-h-screen w-full px-3 md:px-8 py-6 flex flex-col relative">
      <Header />
      {error && error.message === "Failed to fetch" ? (
        <ErrorScreen />
      ) : (
        <>
          <SearchBar />

          {error === "Location not found" ? (
            " "
          ) : (
            <div className="flex flex-col lg:flex-row gap-5 mt-12">
              <CurrentWeather />
              <HourlyForecast />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AppContent;
