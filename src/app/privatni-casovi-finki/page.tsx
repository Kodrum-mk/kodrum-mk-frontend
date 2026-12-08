import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, prepCoursesLd } from "@/lib/structured";
import { loadPrepSessions } from "@/data/prepSessionsApi";
import { FINKI_FORMATS, FINKI_SUBJECTS } from "@/data/finkiSubjects";
import { FINKI_FAQ } from "@/data/faq";
import Faq from "@/components/ui/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";

export const metadata: Metadata = pageMeta({
  title: "Приватни часови за ФИНКИ",
  description:
    "Приватни часови за ФИНКИ: СП, ООП, АПС, Калкулус, Дискретна, Веб и Бази. Во живо во Скопје или онлајн, индивидуално или во мали групи.",
  path: "/privatni-casovi-finki",
});

// Same 60 s cache as /pripremi; the live list below comes from Strapi.
export const revalidate = 60;

export default async function PrivatniCasoviFinkiPage() {
  const { sessions } = await loadPrepSessions(AbortSignal.timeout(3000));
  const finki = sessions.filter((s) => /финки|finki/i.test(s.faculty));
  const coursesLd = prepCoursesLd(finki);

  return (
    <>
      <JsonLd
        data={breadcrumbLd("Приватни часови за ФИНКИ", "/privatni-casovi-finki")}
      />
      {coursesLd && <JsonLd data={coursesLd} />}

      <div className="u-wrap pt-6 sm:pt-10">
        <SectionHeading
          as="h1"
          kicker="ФИНКИ"
          title="Приватни часови за ФИНКИ"
          intro="Нудиме индивидуални (1-на-1) и групни приватни часови за студентите на ФИНКИ за најтешките предмети. Часовите се одвиваат во живо во Скопје или онлајн со искусни ментори."
          className="max-w-3xl"
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/kontakt" variant="yellow" size="lg">
            Договори час
            <Arrow className="h-5 w-5" />
          </Button>
          <Button href="/pripremi" variant="outline" size="lg">
            Види припреми
          </Button>
        </div>
      </div>

      <section className="u-wrap pt-12 sm:pt-16" aria-labelledby="finki-subjects">
        <SectionHeading
          title="Предмети на ФИНКИ"
          intro="Избери предмет за да ги видиш темите и на што се фокусираме."
          className="max-w-3xl"
        />
        <ul id="finki-subjects" className="grid gap-4 sm:grid-cols-2">
          {FINKI_SUBJECTS.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/privatni-casovi-finki/${s.slug}`}
                className="block h-full rounded-2xl border-2 border-line bg-white p-5 transition hover:border-teal"
              >
                <h3 className="text-[19px] font-extrabold text-ink">{s.name}</h3>
                {s.language && (
                  <p className="mt-1 text-[14px] font-bold text-teal-dk">
                    {s.language}
                  </p>
                )}
                <p className="mt-2 text-[15px] leading-relaxed text-body">
                  {s.topics.slice(0, 3).join(", ")} и други.
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="u-wrap pt-12 sm:pt-16">
        <SectionHeading
          title="Формати на часовите"
          className="max-w-3xl"
        />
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

      {finki.length > 0 && (
        <section className="u-wrap pt-12 sm:pt-16">
          <SectionHeading
            title="Следни припреми за ФИНКИ"
            intro="Ако повеќе ти одговара кус интензивен термин пред испит, ова се тековните припреми."
            className="max-w-3xl"
          />
          <ul className="space-y-3">
            {finki.map((prep) => (
              <li
                key={prep.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper-2 p-4"
              >
                <div className="min-w-0">
                  <h3 className="mb-1.5 text-[17px] font-extrabold leading-snug text-ink">
                    {prep.title}
                  </h3>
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
          <div className="mt-6">
            <Button href="/pripremi" variant="teal" size="md">
              Сите припреми
              <Arrow className="h-5 w-5" />
            </Button>
          </div>
        </section>
      )}

      <Faq
        items={FINKI_FAQ}
        id="finki-faq"
        className="u-wrap pb-20 pt-12 sm:pt-16"
      />
    </>
  );
}
