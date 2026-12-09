import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID } from "@/lib/structured";
import { SITE_URL } from "@/lib/site";
import { loadPrepSessions } from "@/data/prepSessionsApi";
import { FINKI_SUBJECTS, type FinkiSubject } from "@/data/finkiSubjects";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { PrepBoard } from "@/components/home/PrepBoard";
import { FormatCards } from "@/components/lessons/FormatCards";
import { Steps } from "@/components/lessons/Steps";
import { CtaBand } from "@/components/lessons/CtaBand";

export const revalidate = 60;

const BASE = "/privatni-casovi-finki";
// BASE itself is archived and redirects here; the subject pages keep their URLs under it
const ALL_SUBJECTS = "/pripremi?fakultet=finki";

const COVERAGE_PILLARS = [
  {
    title: "Од основа до пракса",
    text: "Јасно низ теоријата и логиката зад секој тип задача.",
    icon: (
      <>
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </>
    ),
  },
  {
    title: "Лабораториски вежби",
    text: "Редовна подготовка за вежбите во текот на семестарот.",
    icon: (
      <>
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M12 11h4" />
        <path d="M12 16h4" />
        <path d="M8 11h.01" />
        <path d="M8 16h.01" />
      </>
    ),
  },
  {
    title: "Колоквиуми и испитни рокови",
    text: "Вежбање на реални задачи од претходни сесии.",
    icon: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </>
    ),
  },
];

export function generateStaticParams() {
  return FINKI_SUBJECTS.map((s) => ({ slug: s.slug }));
}

const find = (slug: string): FinkiSubject | undefined =>
  FINKI_SUBJECTS.find((s) => s.slug === slug);

/** Cut at a word boundary so the description stays under Google's ~160 characters. */
function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max)).replace(/[,;:]$/, "") + "…";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return pageMeta({
    // Long names (ООП, АПС) would push the full title past ~60 characters; the H1 keeps the full name.
    title: `Приватни часови: ${s.name.length > 30 ? s.short : s.name}`,
    description: clip(
      `Приватни часови по ${s.name} за студенти на ФИНКИ: ${s.topics
        .slice(0, 3)
        .join(", ")}. Во живо во Скопје или онлајн.`,
    ),
    path: `${BASE}/${s.slug}`,
  });
}

export default async function FinkiSubjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const s = find((await params).slug);
  if (!s) notFound();

  const { sessions } = await loadPrepSessions(AbortSignal.timeout(3000));
  const upcoming = sessions.filter(
    (x) => /финки|finki/i.test(x.faculty) && s.match.test(x.title),
  );
  const url = `${SITE_URL}${BASE}/${s.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Почетна", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Предмети",
          item: `${SITE_URL}/pripremi`,
        },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
    {
      // No price, rating or schedule: none is published for private lessons.
      "@context": "https://schema.org",
      "@type": "Course",
      name: `Приватни часови: ${s.name}`,
      description: `Приватни часови по ${s.name} за студенти на ФИНКИ. Теми: ${s.topics.join("; ")}.`,
      url,
      inLanguage: "mk",
      provider: { "@id": ORG_ID },
    },
  ];

  return (
    <>
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <section className="u-wrap relative pb-14 pt-6 sm:pb-20 sm:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[55%_45%] lg:gap-14">
          <Reveal className="text-center">
            <nav
              aria-label="Навигација"
              className="mb-4 text-[14px] text-muted"
            >
              <Link
                href={ALL_SUBJECTS}
                className="underline-offset-2 hover:underline"
              >
                Предмети за ФИНКИ
              </Link>{" "}
              / <span>{s.name}</span>
            </nav>
            <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">
              {s.language ?? "ФИНКИ"}
            </p>
            <h1 className="mt-3 text-balance text-[clamp(2.1rem,5.4vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-.03em] text-ink">
              Приватни часови по {s.name}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[18px] leading-relaxed text-body sm:text-[19px]">
              Индивидуални (1-на-1) или групни приватни часови по {s.name} за
              студентите на ФИНКИ, во живо во Скопје или онлајн со искусни
              ментори.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/kontakt" variant="yellow" size="lg">
                Договори час
                <Arrow className="h-5 w-5" />
              </Button>
              <Button href={ALL_SUBJECTS} variant="outline" size="lg">
                Сите предмети
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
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
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    <path d="m9 9.5 2 2 4-4" />
                  </svg>
                </span>
                <div>
                  <p className="text-[12px] font-black uppercase tracking-[.18em] text-teal">
                    {s.language
                      ? `${s.short} · ${s.language}`
                      : `ФИНКИ · ${s.short}`}
                  </p>
                  <h2 className="mt-0.5 text-[23px] font-extrabold leading-tight tracking-[-.015em] text-ink sm:text-[25px]">
                    Што покриваме
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-[16.5px] leading-relaxed text-body sm:text-[17px]">
                Го поминуваме целиот материјал чекор по чекор — од основните
                концепти до примена во пракса — со фокус на лабораториски
                задачи, колоквиуми и минати испитни рокови.
              </p>

              <ul className="mt-5 space-y-2.5">
                {COVERAGE_PILLARS.map((item) => (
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
                        {item.icon}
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
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="u-wrap pb-16 sm:pb-20">
        <Reveal>
          <SectionHeading kicker="Формати" title="Како се одвиваат часовите" />
        </Reveal>
        <FormatCards />
      </section>

      {upcoming.length > 0 && (
        <section className="u-wrap pb-16 sm:pb-20">
          <Reveal>
            <SectionHeading
              kicker="Кус и интензивен термин"
              title={`Следни припреми: ${s.short}`}
            />
          </Reveal>
          <Reveal delay={120} className="mx-auto max-w-2xl">
            <PrepBoard sessions={upcoming} title={`Припреми: ${s.short}`} />
            <div className="mt-6 text-center">
              <Button href="/pripremi" variant="teal" size="md">
                Сите Предмети
                <Arrow className="h-5 w-5" />
              </Button>
            </div>
          </Reveal>
        </section>
      )}

      <Steps />

      <section className="u-wrap pb-16 sm:pb-20">
        <Reveal>
          <SectionHeading kicker="ФИНКИ" title="Други предмети" />
        </Reveal>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {FINKI_SUBJECTS.filter((o) => o.slug !== s.slug).map((o) => (
            <li key={o.slug}>
              <Link
                href={`${BASE}/${o.slug}`}
                className="block rounded-full border-2 border-line bg-white px-4 py-2 text-[15px] font-extrabold text-ink shadow-[0_6px_16px_-12px_rgba(30,66,74,.5)] transition hover:border-teal hover:text-teal-dk"
              >
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand topic={`Приватни часови: ${s.name}`} code="ФИНКИ" />
    </>
  );
}
