import sunny from "/icon-sunny.webp";
import fog from "/icon-fog.webp";
import rain from "/icon-rain.webp";
import snow from "/icon-snow.webp";
import storm from "/icon-storm.webp";

export function DetermineIcon(temp) {
  const t = parseInt(temp, 10); // convert string to number

  if (t <= 0) {
    return snow;
  } else if (t > 0 && t <= 15) {
    return fog;
  } else if (t > 15 && t <= 25) {
    return rain;
  } else if (t > 25 && t <= 35) {
    return sunny;
  } else {
    return storm; // very hot/extreme
  }
}
