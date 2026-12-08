import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured";
import {
  TUTOR_BENEFITS,
  TUTOR_FAQ,
  TUTOR_INTRO,
  TUTOR_PROFILES,
  TUTOR_STEPS,
  TUTOR_SUBINTRO,
} from "@/data/tutors";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import CheckTile from "@/components/ui/CheckTile";
import Faq from "@/components/ui/Faq";
import Reveal from "@/components/ui/Reveal";
import { TutorForm } from "@/components/tutors/TutorForm";

export const metadata: Metadata = pageMeta({
  title: "Стани тутор и ментор во Кодрум",
  description:
    "Приклучи се како ментор во Кодрум: флексибилен распоред, фер хонорар и целосна организациска поддршка за предавање факултетски предмети и програмирање.",
  path: "/stani-tutor",
});

const ACCENTS = ["bg-teal", "bg-yellow", "bg-ink", "bg-teal-dk"];

const profileIcons = [
  // graduation cap / advanced students
  <>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
  </>,
  // terminal / engineers
  <>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" x2="20" y1="19" y2="19" />
  </>,
  // lightbulb / clear teaching
  <>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </>,
];

const benefitIcons = [
  // calendar-check: we handle organization
  <>
    <rect x="3.5" y="5" width="17" height="15" rx="3" />
    <path d="M8 3v4M16 3v4M3.5 10h17" />
    <path d="m9.5 15 2 2 3.5-3.5" />
  </>,
  // clock: flexible schedule
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </>,
  // award / value: fair compensation
  <>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </>,
  // users: team of engineers
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
];

const applicationNotes = [
  "Одговараме на секоја пријава по е-пошта или телефон",
  "Пријавата не те обврзува — условите и термините ги договараме заедно",
  "Можност за држење редовни приватни часови, групни припреми или Kodrum Junior",
];

export default function StaniTutorPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Стани тутор", "/stani-tutor")} />

      {/* Split Hero: pitch on the left, "Кого бараме" profile card on the right */}
      <section className="u-wrap pb-16 pt-6 sm:pb-20 sm:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <Reveal className="text-center lg:text-left">
            <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">
              Стани ментор во Кодрум
            </p>
            <h1 className="mt-3 text-balance text-[clamp(2.1rem,4.8vw,3.45rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-ink">
              Сподели го знаењето со помладите колеги
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[18px] leading-relaxed text-body sm:text-[19px] lg:mx-0">
              {TUTOR_INTRO}
            </p>
            <p className="mx-auto mt-3.5 max-w-xl text-[16.5px] leading-relaxed text-body sm:text-[17.5px] lg:mx-0">
              {TUTOR_SUBINTRO}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button href="#prijava" variant="yellow" size="lg">
                Пријави се
                <Arrow className="h-5 w-5" />
              </Button>
              <Button href="/za-nas#tim" variant="outline" size="lg">
                Запознај го тимот
              </Button>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <Card className="relative overflow-hidden p-6 sm:p-8">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1.5 bg-teal"
              />
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-lt text-teal-dk"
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <line x1="19" x2="19" y1="8" y2="14" />
                    <line x1="22" x2="16" y1="11" y2="11" />
                  </svg>
                </span>
                <div>
                  <p className="text-[12px] font-black uppercase tracking-[.18em] text-teal">
                    Отворен повик · Скопје и онлајн
                  </p>
                  <h2 className="mt-0.5 text-[22px] font-extrabold leading-tight tracking-[-.015em] text-ink sm:text-[24px]">
                    Кого бараме
                  </h2>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {TUTOR_PROFILES.map((item, i) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-line bg-paper-2 p-3.5"
                  >
                    <span
                      aria-hidden
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-white text-teal-dk shadow-[0_2px_8px_-4px_rgba(30,66,74,.25)]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-[18px] w-[18px]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {profileIcons[i]}
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-extrabold leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-snug text-muted">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-yellow bg-yellow-lt px-4 py-3.5">
                <span
                  aria-hidden
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-yellow text-[13px] font-black text-ink"
                >
                  ★
                </span>
                <p className="text-[14.5px] font-semibold leading-snug text-ink">
                  Примарно за предмети од <strong>ФИНКИ, ФЕИТ, МФС и Економски</strong>, со можност за вклучување и во{" "}
                  <strong>Kodrum Junior</strong> (8–18 год.).
                </p>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Benefits: 2x2 accented cards */}
      <section className="u-wrap pb-16 sm:pb-20" aria-labelledby="tutor-benefits">
        <Reveal>
          <SectionHeading
            kicker="Зошто со нас"
            title="Што добиваш како ментор"
            intro="Создадовме услови во кои можеш да уживаш во предавањето, без губење време на логистика."
          />
        </Reveal>
        <ul id="tutor-benefits" className="grid gap-5 md:grid-cols-2">
          {TUTOR_BENEFITS.map((b, i) => (
            <li key={b.title}>
              <Reveal delay={(i % 2) * 100} className="h-full">
                <Card className="relative flex h-full items-start gap-4 overflow-hidden p-6 sm:p-7">
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-1.5 ${ACCENTS[i % ACCENTS.length]}`}
                  />
                  <span
                    aria-hidden
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-lt text-teal-dk"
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
                      {benefitIcons[i]}
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-body">
                      {b.text}
                    </p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* 3 Steps */}
      <section className="u-wrap pb-16 sm:pb-20" aria-labelledby="tutor-steps">
        <Reveal>
          <SectionHeading
            kicker="Чекор по чекор"
            title="Како изгледа процесот"
            intro="Едноставно и брзо — од првата порака до првиот час."
          />
        </Reveal>
        <ol id="tutor-steps" className="grid gap-5 md:grid-cols-3">
          {TUTOR_STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 120} className="h-full">
                <Card className="h-full p-6 sm:p-7">
                  <span
                    aria-hidden
                    className="grid h-11 w-11 place-items-center rounded-full bg-yellow text-[19px] font-black text-ink shadow-[0_3px_0_#c99f00]"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[21px] font-extrabold tracking-[-.01em] text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-body">
                    {s.text}
                  </p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Split Application Section */}
      <section id="prijava" className="u-wrap scroll-mt-28 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          <Reveal>
            <SectionHeading
              kicker="Пријава"
              title="Испрати пријава за ментор"
              intro="Остави ги основните податоци и предметите во кои се чувствуваш најсигурно. Ќе ти се јавиме за краток разговор."
              align="left"
              className="mb-6"
            />
            <Card tone="teal" className="p-6">
              <h3 className="text-[19px] font-extrabold leading-tight text-ink">
                Добро е да знаеш
              </h3>
              <ul className="mt-4 space-y-3">
                {applicationNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-[15.5px] leading-snug text-body"
                  >
                    <CheckTile />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <TutorForm />
          </Reveal>
        </div>
      </section>

      <Faq
        items={TUTOR_FAQ}
        id="tutor-faq"
        className="u-wrap pb-16 sm:pb-24"
      />
    </>
  );
}
