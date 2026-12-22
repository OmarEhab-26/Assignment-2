import dayjs from "dayjs";

// Shows the date as day/month/year
export function formatDate(dateString) {
  return dayjs(dateString).format("DD/MM/YYYY");
}

// Gets the year as a number
export function yearOf(dateString) {
  return dayjs(dateString).year();
}

// Adds days, then formats as year-month-day
export function addDays(dateString, days) {
  return dayjs(dateString).add(days, "day").format("YYYY-MM-DD");
}

// The package I installed from npm
export const myPackage = "nanoid";