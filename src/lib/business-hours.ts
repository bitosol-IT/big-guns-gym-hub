import type businessData from "@/data/business.json";

type BusinessHours = typeof businessData.hours;

function toMinutes(time: string): number {
  const [hours = "0", minutes = "0"] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
}

export function isOpenAt(date: Date, schedule: BusinessHours): boolean {
  const parts = new Map(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: schedule.timeZone,
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );
  const weekday = parts.get("weekday");
  const hour = Number(parts.get("hour"));
  const minute = Number(parts.get("minute"));
  const currentDay = schedule.week.find((day) => day.day === weekday);

  if (!currentDay || currentDay.closed || !currentDay.open || !currentDay.close) {
    return false;
  }

  const currentMinutes = hour * 60 + minute;
  return currentMinutes >= toMinutes(currentDay.open) && currentMinutes < toMinutes(currentDay.close);
}

export function formatBusinessTime(time: string): string {
  const [hourText = "0", minuteText = "00"] = time.split(":");
  const hour = Number(hourText);
  const displayHour = hour % 12 || 12;
  const suffix = hour < 12 ? "AM" : "PM";
  return `${displayHour}:${minuteText} ${suffix}`;
}