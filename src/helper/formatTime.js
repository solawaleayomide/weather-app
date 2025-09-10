// Helper to convert 24h -> 12h am/pm
export function formatTime(timeString) {
  let [hour] = timeString.split(":").map(Number);
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12; // convert 0 -> 12, 13 -> 1, etc.
  return `${hour} ${ampm}`;
}
