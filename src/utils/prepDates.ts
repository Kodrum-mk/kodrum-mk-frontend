import type { PrepSession } from "@/types";

/** Date helpers shared by the /pripremi page and the signup form. */

export function parseIsoDate(value?: string) {
  if (!value) return null;
  const parts = value.split("-").map(Number);
  const parsed =
    parts.length === 3 && parts.every(Number.isFinite)
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function getDaysUntilStart(session: PrepSession) {
  const start = parseIsoDate(session.startDateIso);
  if (!start) return Number.POSITIVE_INFINITY;
  const today = startOfLocalDay(new Date());
  const startDay = startOfLocalDay(start);
  return Math.round((startDay.getTime() - today.getTime()) / 86_400_000);
}

export function hasSessionStarted(session: PrepSession) {
  return getDaysUntilStart(session) <= 0;
}

export function formatPaymentDeadline(session: PrepSession) {
  const start = parseIsoDate(session.startDateIso);
  if (!start) return null;

  const deadline = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate() - 1,
  );
  return new Intl.DateTimeFormat("mk-MK", {
    day: "numeric",
    month: "long",
  }).format(deadline);
}

/**
 * The schedule as it is stamped onto the application. `attendanceText` is a
 * Strapi string column, so a subject with many blocks falls back to a compact
 * summary rather than overflowing it.
 */
export function formatAttendanceSchedule(session: PrepSession) {
  const full = session.datesLabel ?? session.startDate;
  if (full.length <= 180) return full;

  const blockCount = session.dateBlocks?.length ?? 0;
  return `од ${session.startDate}, ${blockCount} термини`;
}

/** "4.500 МКД". The separator is written out: browsers without Macedonian locale data would print "4,500". */
export function formatMkd(price: number) {
  return `${String(Math.round(price)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} МКД`;
}
