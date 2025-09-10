export function forCurrentDay() {
  const today = new Date();

  return today.toLocaleDateString("en-US", {
    weekday: "long", // e.g. Tuesday
    month: "short", // e.g. Aug
    day: "numeric", // e.g. 5
    year: "numeric", // e.g. 2025
  });
}

export function forCurentDrowdownDay(dayString) {
  const today = new Date(dayString);

  return today.toLocaleDateString("en-US", {
    weekday: "long", // e.g. Tuesday
  });
}
