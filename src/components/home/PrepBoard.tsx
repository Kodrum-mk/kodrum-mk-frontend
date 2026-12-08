import type { PrepSession } from "@/types";
import { NoPreps } from "@/components/shared/NoPreps";

/** The "Следни предмети" board: an icon header and one row per session (title, faculty chip, start date). */
export function PrepBoard({
  sessions,
  title = "Следни предмети",
}: {
  sessions: PrepSession[];
  title?: string;
}) {
  return (
    <div className="rounded-3xl border-2 border-line bg-white p-6 shadow-[0_24px_50px_-40px_rgba(30,66,74,.6)] sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span
          aria-hidden
          className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-lt text-teal-dk"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3.5" y="5" width="17" height="15" rx="3" />
            <path d="M8 3v4M16 3v4M3.5 10h17" />
          </svg>
        </span>
        <h3 className="text-[22px] font-extrabold text-ink">{title}</h3>
      </div>
      {sessions.length === 0 ? (
        <NoPreps />
      ) : (
      <ul className="space-y-3">
        {sessions.map((prep) => (
          <li
            key={prep.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper-2 p-4"
          >
            <div className="min-w-0">
              <h4 className="mb-1.5 text-[17px] font-extrabold leading-snug text-ink">
                {prep.title}
              </h4>
              <span className="inline-block rounded-full bg-teal-lt px-3 py-0.5 text-[13px] font-bold text-teal-dk">
                {prep.faculty}
              </span>
            </div>
            <div className="shrink-0 text-right text-[18px] font-extrabold text-ink">
              {prep.startDate}
            </div>
          </li>
        ))}
      </ul>
      )}
    </div>
  );
}
