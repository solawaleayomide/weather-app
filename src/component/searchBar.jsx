import { Search } from "lucide-react";
import { useWeather } from "../context/weatherContext";
import { useState } from "react";

function SearchBar() {
  const { setPlace, error, loading } = useWeather();

  const [searchTerm, setSearchTerm] = useState("");

  function handlesubmit(e) {
    e.preventDefault();

    const cityName = searchTerm.trim();
    if (!cityName) return;

    setPlace(cityName);
    setSearchTerm("");
  }

  return (
    <div className="text-center mt-[7rem]">
      <h1 className="text-neutral-0 font-display text-4xl font-bold">
        How's the sky looking today?
      </h1>

      <form className="mt-6 flex justify-center gap-2" onSubmit={handlesubmit}>
        <div className="relative w-80">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-100" />
          <input
            type="text"
            value={searchTerm}
            placeholder={
              loading ? "Loading, Please wait ..." : "Search for a place ..."
            }
            disabled={loading}
            className="bg-neutral-600 px-3 py-2 rounded-lg text-neutral-100 text-sm focus:outline placeholder:text-neutral-100 placeholder:text-sm w-full pl-8"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="bg-blue-500 rounded-lg text-neutral-100 px-3 py-2 text-sm font-medium hover:bg-blue-700 transition"
        >
          {loading ? (
            <span className="inline-block w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
          ) : (
            "Search"
          )}
        </button>
      </form>
      {error === "Location not found" && (
        <p className="mt-12 text-neutral-0 text-[1.2rem]">
          No search result found
        </p>
      )}
    </div>
  );
}

export default SearchBar;
