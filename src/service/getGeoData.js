export async function getGeoData(place) {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${place}&count=1`
  );
  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Location not found");
  }

  const { latitude, longitude, name, country } = data.results[0];
  return { lat: latitude, lon: longitude, name, country };
}
