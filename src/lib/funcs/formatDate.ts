import { format } from "date-fns";

export function formatNewsDate(
  dateString: string,
  _locale: "ru" | "en" = "en",
): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.warn(`Invalid date string: ${dateString}`);
      return dateString;
    }

    return format(date, "dd.MM.yy");
  } catch (error) {
    console.error(`Error formatting date: ${dateString}`, error);
    return dateString;
  }
}

export function formatNewsBadgeDate(
  dateString: string,
  _locale: "ru" | "en" = "en",
): string {
  try {
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
      console.warn(`Invalid date string: ${dateString}`);
      return dateString;
    }

    return format(date, "dd.MM.yy");
  } catch (error) {
    console.error(`Error formatting badge date: ${dateString}`, error);
    return dateString;
  }
}
