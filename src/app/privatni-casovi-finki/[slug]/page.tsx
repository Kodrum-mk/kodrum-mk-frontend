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
import CheckTile from "@/components/ui/CheckTile";
import Reveal from "@/components/ui/Reveal";
import { PrepBoard } from "@/components/home/PrepBoard";
import { FormatCards } from "@/components/lessons/FormatCards";
import { Steps } from "@/components/lessons/Steps";
import { CtaBand } from "@/components/lessons/CtaBand";

export const revalidate = 60;

const BASE = "/privatni-casovi-finki";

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
          name: "Приватни часови за ФИНКИ",
          item: `${SITE_URL}${BASE}`,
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
            <nav aria-label="Навигација" className="mb-4 text-[14px] text-muted">
              <Link href={BASE} className="underline-offset-2 hover:underline">
                Приватни часови за ФИНКИ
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
              <Button href={BASE} variant="outline" size="lg">
                Сите предмети
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Card className="p-6 sm:p-8">
              <h2 className="mb-5 text-[24px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                Што покриваме
              </h2>
              <ul className="space-y-3">
                {s.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 text-[17px] leading-relaxed text-body"
                  >
                    <CheckTile />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
              {s.examFocus && (
                <p className="mt-6 border-t-2 border-line pt-5 text-[16px] leading-relaxed text-body">
                  <strong className="text-ink">Фокус за испит:</strong>{" "}
                  {s.examFocus}
                </p>
              )}
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="u-wrap pb-16 sm:pb-20">
        <Reveal>
          <SectionHeading
            kicker="Формати"
            title="Како се одвиваат часовите"
          />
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
                Сите припреми
                <Arrow className="h-5 w-5" />
              </Button>
            </div>
          </Reveal>
        </section>
      )}

      <Steps />

      <section className="u-wrap pb-16 sm:pb-20">
        <Reveal>
          <SectionHeading
            kicker="ФИНКИ"
            title="Други предмети"
          />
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
