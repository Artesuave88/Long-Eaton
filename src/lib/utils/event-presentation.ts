import type { EventItem } from "$types/content";
import { hasDeadlinePassed } from "$utils/dates";

// A short visual companion to the complete, accessible date shown on each card.
export function getEventDateStamp(event: EventItem, now = new Date()) {
  if (event.isTbc)
    return { label: "Date", value: "TBC", caption: "To confirm" };
  if (event.recurrence && !event.dates?.length) {
    const days = event.daysOfWeek?.length
      ? event.daysOfWeek
      : event.dayOfWeek
        ? [event.dayOfWeek]
        : [];
    return {
      label: event.recurrence === "weekly" ? "Weekly" : "Monthly",
      value:
        days.length === 1
          ? days[0].slice(0, 3)
          : days.length > 1
            ? "Days"
            : "See",
      caption: days.length > 1 ? "See schedule" : "Regular",
    };
  }
  const date = event.dates?.length
    ? [...event.dates]
        .sort()
        .find((value) => !hasDeadlinePassed(value, now, event.endTime))
    : event.date;
  if (!date) return { label: "Dates", value: "See", caption: "See details" };
  const parsed = new Date(`${date.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime()))
    return { label: "Dates", value: "See", caption: "See details" };
  return {
    label: new Intl.DateTimeFormat("en-GB", {
      month: "short",
      timeZone: "Europe/London",
    }).format(parsed),
    value: String(parsed.getUTCDate()).padStart(2, "0"),
    caption: event.dates?.length
      ? "Next date"
      : event.endDate && event.endDate !== event.date
        ? "From"
        : new Intl.DateTimeFormat("en-GB", {
            weekday: "short",
            timeZone: "Europe/London",
          }).format(parsed),
  };
}
