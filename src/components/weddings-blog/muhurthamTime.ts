/** The gaps, in minutes before the muhurtham, used by the sample run sheet. */
export const BACKWARDS_STEPS = [
  {
    minutes: 0,
    label: "Muhurtham",
    detail: "The fixed point, at the exact time your priest confirms.",
    fixed: true,
  },
  {
    minutes: 30,
    label: "Couple dressed, checked and ready",
    detail: "Protected window for seating and photography.",
    fixed: false,
  },
  {
    minutes: 60,
    label: "Priest-led preparation begins",
    detail: "Required items checked. Only the priest confirms ritual timing.",
    fixed: false,
  },
  {
    minutes: 90,
    label: "Rooms cleared; breakfast nearing close",
    detail: "Rooms are free for final preparation.",
    fixed: false,
  },
  {
    minutes: 150,
    label: "Makeup and dressing underway; breakfast opens",
    detail: "One helper keeps watch on the clock.",
    fixed: false,
  },
  {
    minutes: 180,
    label: "Key team arrives",
    detail: "Power, water, access and vendor check.",
    fixed: false,
  },
] as const;

/** "07:30" -> minutes after midnight, or null when the value is not a valid time. */
export function parseTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const mins = Number(match[2]);
  if (hours > 23 || mins > 59) return null;
  return hours * 60 + mins;
}

/** Minutes after midnight -> "7:30 AM". Wraps past midnight. */
export function formatClock(total: number): string {
  const day = 24 * 60;
  const wrapped = ((total % day) + day) % day;
  const hours = Math.floor(wrapped / 60);
  const mins = wrapped % 60;
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(mins).padStart(2, "0")} ${suffix}`;
}

/** The time of each step for a given muhurtham, in minutes after midnight. */
export function backwardsTimes(muhurtham: number) {
  return BACKWARDS_STEPS.map((step) => ({ ...step, at: muhurtham - step.minutes }));
}
