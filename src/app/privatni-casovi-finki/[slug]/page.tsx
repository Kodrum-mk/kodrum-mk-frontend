import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID } from "@/lib/structured";
import { SITE_URL } from "@/lib/site";
import { loadPrepSessions } from "@/data/prepSessionsApi";
import {
  FINKI_FORMATS,
  FINKI_SUBJECTS,
  type FinkiSubject,
} from "@/data/finkiSubjects";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";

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
    title: `Приватни часови: ${s.name}`,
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

      <div className="u-wrap pt-6 sm:pt-10">
        <nav aria-label="Навигација" className="mb-4 text-[14px] text-muted">
          <Link href={BASE} className="underline-offset-2 hover:underline">
            Приватни часови за ФИНКИ
          </Link>{" "}
          / <span>{s.name}</span>
        </nav>
        <SectionHeading
          as="h1"
          kicker={s.language ?? "ФИНКИ"}
          title={`Приватни часови по ${s.name}`}
          intro={`Индивидуални (1-на-1) или групни приватни часови по ${s.name} за студентите на ФИНКИ, во живо во Скопје или онлајн со искусни ментори.`}
          className="max-w-3xl"
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/kontakt" variant="yellow" size="lg">
            Договори час
            <Arrow className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <section className="u-wrap pt-12 sm:pt-16">
        <SectionHeading title="Што покриваме" className="max-w-3xl" />
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {s.topics.map((t) => (
            <li
              key={t}
              className="flex items-start gap-3 text-[17px] leading-relaxed text-body"
            >
              <span
                aria-hidden
                className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal"
              />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        {s.examFocus && (
          <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-body">
            <strong className="text-ink">Фокус за испит:</strong> {s.examFocus}
          </p>
        )}
      </section>

      <section className="u-wrap pt-12 sm:pt-16">
        <SectionHeading title="Како се одвиваат часовите" className="max-w-3xl" />
        <ul className="grid gap-4 sm:grid-cols-3">
          {FINKI_FORMATS.map((f) => (
            <li
              key={f.name}
              className="rounded-2xl border border-line bg-paper-2 p-5"
            >
              <h3 className="text-[18px] font-extrabold text-ink">{f.name}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-body">
                {f.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {upcoming.length > 0 && (
        <section className="u-wrap pt-12 sm:pt-16">
          <SectionHeading
            title={`Следни припреми: ${s.short}`}
            className="max-w-3xl"
          />
          <ul className="space-y-3">
            {upcoming.map((prep) => (
              <li
                key={prep.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper-2 p-4"
              >
                <h3 className="text-[17px] font-extrabold leading-snug text-ink">
                  {prep.title}
                </h3>
                <div className="shrink-0 text-right text-[18px] font-extrabold text-ink">
                  {prep.startDate}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button href="/pripremi" variant="teal" size="md">
              Сите припреми
              <Arrow className="h-5 w-5" />
            </Button>
          </div>
        </section>
      )}

      <section className="u-wrap pb-20 pt-12 sm:pt-16">
        <SectionHeading title="Други предмети на ФИНКИ" className="max-w-3xl" />
        <ul className="flex flex-wrap gap-2">
          {FINKI_SUBJECTS.filter((o) => o.slug !== s.slug).map((o) => (
            <li key={o.slug}>
              <Link
                href={`${BASE}/${o.slug}`}
                className="inline-block rounded-full border-2 border-line bg-white px-4 py-2 text-[15px] font-bold text-ink transition hover:border-teal"
              >
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
