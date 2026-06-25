import { HOURS } from "./constants";

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function isOpenNow(): boolean {
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  for (const schedule of HOURS) {
    if (!schedule.dayIndices.includes(day)) continue;

    const [openStr, closeStr] = schedule.hours.split(" – ");
    const open = parseTimeToMinutes(openStr);
    const close = parseTimeToMinutes(closeStr);

    if (minutes >= open && minutes < close) return true;
  }

  return false;
}

function parseTimeToMinutes(time: string): number {
  const match = time.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 0;

  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + mins;
}

export function formatPhoneDisplay(phone: string): string {
  return phone;
}
