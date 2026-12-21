import { format } from "date-fns";
import { tz } from "@date-fns/tz";

// Returns the date as YYYY-MM-DD, in the given time zone or the device's local time
export function toDateString(date: Date, timeZone?: string): string {
  return format(
    date,
    "yyyy-MM-dd",
    timeZone ? { in: tz(timeZone) } : undefined,
  );
}
