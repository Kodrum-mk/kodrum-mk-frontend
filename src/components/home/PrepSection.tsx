import { loadPrepSessions } from "@/data/prepSessionsApi";
import { PrepBoard } from "./PrepBoard";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const bullets = [
  "Подготовка за испит",
  "Може да се следи физички на локација или онлајн преку повик",
  "Се организира на однапред одредени датуми",
  "Најчесто трае 2 до 3 часа дневно",
  "Обично се одвива во неколку дена, зависно од предметот",
  "Фокусот е на решавање испитни задачи и практична подготовка",
];

export async function PrepSection() {
  const { sessions } = await loadPrepSessions();
  const upcoming = sessions.slice(0, 3);

  return (
    <section className="u-wrap pb-16 sm:pb-20">
      <SectionHeading
        title="Припреми"
        intro="Во живо или online подготовки за испит организирани по факултет и предмет, најавени неколку недели пред испитните рокови."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[45%_55%] lg:gap-8">
        {/* Left: info */}
        <Reveal>
          <ul className="mb-7 space-y-3">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-[17px] leading-relaxed text-body"
              >
                <span
                  aria-hidden
                  className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-lt text-teal-dk"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
                    <path
                      d="m9 6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <Button
            href="/pripremi"
            variant="yellow"
            size="lg"
            data-analytics-subject="Припреми"
          >
            Види календар
            <Arrow className="h-5 w-5" />
          </Button>
        </Reveal>

        {/* Right: upcoming sessions board */}
        <Reveal delay={120}>
          <PrepBoard sessions={upcoming} />
        </Reveal>
      </div>
    </section>
  );
}
