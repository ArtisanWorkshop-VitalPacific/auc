export const TZ = "America/Los_Angeles";
const OPEN_MIN = 8 * 60;
const CLOSE_MIN = 22 * 60;
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function zonedParts(date, timeZone = TZ) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  });
  const map = {};
  for (const part of fmt.formatToParts(date)) map[part.type] = part.value;
  let hour = Number(map.hour);
  if (hour === 24) hour = 0;
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour,
    minute: Number(map.minute),
    weekday: map.weekday,
    tz: map.timeZoneName,
  };
}

export function zonedTimeToUtc(year, month, day, hour, minute, timeZone = TZ) {
  let instant = Date.UTC(year, month - 1, day, hour, minute);
  const desired = instant;
  for (let i = 0; i < 2; i += 1) {
    const shown = zonedParts(new Date(instant), timeZone);
    const shownAsUtc = Date.UTC(shown.year, shown.month - 1, shown.day, shown.hour, shown.minute);
    instant -= shownAsUtc - desired;
  }
  return new Date(instant);
}

function formatSlotLabel(mins) {
  let h = Math.floor(mins / 60);
  const m = mins % 60;
  const ap = h >= 12 ? "pm" : "am";
  h %= 12;
  if (h === 0) h = 12;
  return `${h}:${String(m).padStart(2, "0")} ${ap}`;
}

function groupName(mins) {
  if (mins < 12 * 60) return "Morning";
  if (mins < 17 * 60) return "Afternoon";
  return "Evening and after hours";
}

function calendarDate(dayOffset, now, timeZone) {
  const today = zonedParts(now, timeZone);
  const anchor = zonedTimeToUtc(today.year, today.month, today.day, 12, 0, timeZone);
  return zonedParts(new Date(anchor.getTime() + dayOffset * 86400000), timeZone);
}

export function slotList(dayOffset, now = new Date(), timeZone = TZ) {
  const today = zonedParts(now, timeZone);
  const target = calendarDate(dayOffset, now, timeZone);
  const nowMin = today.hour * 60 + today.minute;
  const slots = [];
  for (let m = OPEN_MIN; m < CLOSE_MIN; m += 15) {
    if (dayOffset === 0 && m <= nowMin) continue;
    const dt = zonedTimeToUtc(target.year, target.month, target.day, Math.floor(m / 60), m % 60, timeZone);
    slots.push({
      minutes: m,
      label: formatSlotLabel(m),
      group: groupName(m),
      iso: dt.toISOString(),
    });
  }
  return slots;
}

export function longDate(dayOffset, now = new Date(), timeZone = TZ) {
  const target = calendarDate(dayOffset, now, timeZone);
  const noon = zonedTimeToUtc(target.year, target.month, target.day, 12, 0, timeZone);
  const map = {};
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZoneName: "short",
  });
  for (const part of fmt.formatToParts(noon)) map[part.type] = part.value;
  return `${map.weekday}, ${map.month} ${Number(map.day)} (${map.timeZoneName})`;
}

export function appointmentWhen(dayOffset, slot, now = new Date(), timeZone = TZ) {
  const target = calendarDate(dayOffset, now, timeZone);
  const noon = zonedTimeToUtc(target.year, target.month, target.day, 12, 0, timeZone);
  const map = {};
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone, month: "short", day: "numeric" });
  for (const part of fmt.formatToParts(noon)) map[part.type] = part.value;
  const dayWord = dayOffset === 0 ? "Today" : "Tomorrow";
  const time = slot.label.replace(/\b(am|pm)\b/g, (m) => m.toUpperCase());
  return `${dayWord}, ${map.month}. ${Number(map.day)} at ${time}`;
}

export function zoneLong(now = new Date(), timeZone = TZ) {
  const tz = zonedParts(now, timeZone).tz;
  if (tz === "PDT") return "Pacific Daylight Time (PDT)";
  if (tz === "PST") return "Pacific Standard Time (PST)";
  return `Pacific Time (${tz})`;
}

export function isOpen(now = new Date(), timeZone = TZ) {
  const p = zonedParts(now, timeZone);
  const m = p.hour * 60 + p.minute;
  return m >= OPEN_MIN && m < CLOSE_MIN;
}

/** Marketing page hours are 8 a.m.–9 p.m., which is what the virtual-care hero states. */
export function isVirtualOpen(now = new Date(), timeZone = TZ) {
  const p = zonedParts(now, timeZone);
  const m = p.hour * 60 + p.minute;
  return m >= 8 * 60 && m < 21 * 60;
}

export function weekdayIndex(now = new Date(), timeZone = TZ) {
  const i = WEEK.indexOf(zonedParts(now, timeZone).weekday);
  return i < 0 ? 0 : i;
}

export const WEEKDAYS = WEEK;
