import Link from "next/link";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";
import { loadPrepSessions } from "@/data/prepSessionsApi";
import { cn } from "@/utils/cn";
import type { PrepSession } from "@/types";

const faculties: { name: string; href?: string }[] = [
  { name: "ФИНКИ", href: "/privatni-casovi-finki" },
  { name: "ФЕИТ", href: "/privatni-casovi-feit" },
  { name: "МФС", href: "/privatni-casovi-mfs" },
  { name: "Економски" },
];

const pill =
  "block rounded-full border-2 border-line bg-white px-4 py-2 text-[15px] font-extrabold text-ink shadow-[0_6px_16px_-12px_rgba(30,66,74,.5)]";

function CalendarTile() {
  return (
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
  );
}

/** The first upcoming prep from Strapi. Spots are left out: the loader fills in a default when Strapi has none. */
function NextPrepCard({ prep }: { prep: PrepSession | undefined }) {
  return (
    <div className="rounded-3xl border-2 border-line bg-white p-6 shadow-[0_24px_50px_-40px_rgba(30,66,74,.6)] sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <CalendarTile />
        <h2 className="text-[22px] font-extrabold text-ink">
          {prep ? "Следен предмет" : "Припреми за испитните рокови"}
        </h2>
      </div>

      {prep ? (
        <div className="rounded-2xl border border-line bg-paper-2 p-5">
          <span className="inline-block rounded-full bg-teal-lt px-3 py-0.5 text-[13px] font-bold text-teal-dk">
            {prep.faculty}
          </span>
          <h3 className="mt-2 text-[22px] font-extrabold leading-snug text-ink">
            {prep.title}
          </h3>
          <p className="mt-2 text-[18px] font-extrabold text-teal-dk">
            {prep.datesLabel || prep.startDate}
          </p>
          {prep.format && (
            <p className="mt-2 text-[16px] text-body">{prep.format}</p>
          )}
        </div>
      ) : (
        <p className="text-[17px] leading-relaxed text-body">
          Подготовка за колоквиуми и испити, во живо или онлајн, во мали групи на
          однапред одредени датуми. Распоредот и слободните места се во
          календарот.
        </p>
      )}

      <Button
        href="/pripremi"
        variant="outline"
        size="lg"
        data-analytics-subject="Види календар"
        className="mt-6 w-full sm:w-auto"
      >
        Види календар
        <Arrow className="h-5 w-5" />
      </Button>
    </div>
  );
}

export async function Hero() {
  const { sessions } = await loadPrepSessions(AbortSignal.timeout(3000));

  return (
    <section className="u-wrap relative pb-10 pt-6 sm:pb-14 sm:pt-12">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <Reveal className="text-center lg:text-left">
          <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">
            Испитна подготовка
          </p>
          <h1 className="mt-3 text-balance text-[clamp(2.1rem,5vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-ink">
            Приватни часови и припреми за испити во Скопје
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[18px] leading-relaxed text-body sm:text-[19px] lg:mx-0">
            За студенти од ФИНКИ, ФЕИТ, МФС и Економски: решаваме реални испитни
            задачи, во мали групи или 1-на-1, во живо или онлајн.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button
              href="/kontakt"
              variant="yellow"
              size="lg"
              data-analytics-subject="Пријави се за предмет"
            >
              Пријави се за предмет
              <Arrow className="h-5 w-5" />
            </Button>
            <Button
              href="/pripremi"
              variant="outline"
              size="lg"
              data-analytics-subject="Види предмети"
            >
              Види предмети
            </Button>
          </div>
          <div className="mt-8">
            <p className="mb-3 text-[15px] font-bold text-muted">
              За студенти од:
            </p>
            <ul className="flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {faculties.map((f) => (
                <li key={f.name}>
                  {f.href ? (
                    <Link
                      href={f.href}
                      className={cn(
                        pill,
                        "transition hover:border-teal hover:text-teal-dk",
                      )}
                    >
                      {f.name}
                    </Link>
                  ) : (
                    <span className={pill}>{f.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <NextPrepCard prep={sessions[0]} />
        </Reveal>
      </div>
    </section>
  );
}
