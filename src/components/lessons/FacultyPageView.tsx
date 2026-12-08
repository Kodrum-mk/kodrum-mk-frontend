import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, prepCoursesLd } from "@/lib/structured";
import { loadPrepSessions } from "@/data/prepSessionsApi";
import type { FacultyPage } from "@/data/facultyPages";
import Faq from "@/components/ui/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import CheckTile from "@/components/ui/CheckTile";
import Reveal from "@/components/ui/Reveal";
import { PrepBoard } from "@/components/home/PrepBoard";
import { SubjectCard } from "./SubjectCard";
import { FormatCards } from "./FormatCards";
import { Steps } from "./Steps";
import { CtaBand } from "./CtaBand";
import { cn } from "@/utils/cn";

const pill =
  "block rounded-full border-2 border-line bg-white px-4 py-2 text-[15px] font-extrabold text-ink shadow-[0_6px_16px_-12px_rgba(30,66,74,.5)]";

/** The private-lessons landing page for one faculty: hero, subjects, formats, live preps, steps, FAQ, CTA. */
export async function FacultyPageView({ page }: { page: FacultyPage }) {
  const { sessions } = await loadPrepSessions(AbortSignal.timeout(3000));
  const live = sessions.filter((s) => page.match.test(s.faculty));
  const coursesLd = prepCoursesLd(live);

  return (
    <>
      <JsonLd data={breadcrumbLd(page.title, page.path)} />
      {coursesLd && <JsonLd data={coursesLd} />}

      <section className="u-wrap relative pb-14 pt-6 sm:pb-20 sm:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[55%_45%] lg:gap-14">
          <Reveal className="text-center">
            <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">
              {page.code}
            </p>
            <h1 className="mt-3 text-balance text-[clamp(2.3rem,6vw,4.2rem)] font-extrabold leading-[1.06] tracking-[-.03em] text-ink">
              {page.title}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[18px] leading-relaxed text-body sm:text-[19px]">
              {page.intro}
            </p>
            <div className="mt-8">
              <p className="mb-3 text-[15px] font-bold text-muted">Предмети:</p>
              <ul className="flex flex-wrap justify-center gap-2.5">
                {page.subjects.map((s) => (
                  <li key={s.name}>
                    {s.slug ? (
                      <Link
                        href={`${page.path}/${s.slug}`}
                        className={cn(
                          pill,
                          "transition hover:border-teal hover:text-teal-dk",
                        )}
                      >
                        {s.short ?? s.name}
                      </Link>
                    ) : (
                      <span className={pill}>{s.short ?? s.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/kontakt" variant="yellow" size="lg">
                Договори час
                <Arrow className="h-5 w-5" />
              </Button>
              <Button href="/pripremi" variant="outline" size="lg">
                Види припреми
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Card className="p-6 sm:p-8">
              <h2 className="mb-5 text-[24px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                Како работиме
              </h2>
              <ul className="space-y-3">
                {page.heroPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 text-[17px] leading-relaxed text-body"
                  >
                    <CheckTile />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="u-wrap pb-16 sm:pb-20" aria-labelledby={`${page.id}-subjects`}>
        <Reveal>
          <SectionHeading
            kicker="Предмети"
            title="Избери предмет"
            intro={page.subjectsIntro}
          />
        </Reveal>
        <ul
          id={`${page.id}-subjects`}
          className={cn(
            "grid gap-5 sm:grid-cols-2",
            page.columns === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {page.subjects.map((s, i) => (
            <li key={s.name}>
              <Reveal delay={(i % page.columns) * 80} className="h-full">
                <SubjectCard subject={s} index={i} base={page.path} />
              </Reveal>
            </li>
          ))}
          <li>
            <Reveal delay={240} className="h-full">
              <Card
                tone="teal"
                className="flex h-full flex-col justify-center p-6 text-center"
              >
                <h3 className="text-[22px] font-extrabold leading-tight tracking-[-.02em] text-ink">
                  Не го гледаш предметот?
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-body">
                  Пиши ни и ќе се договориме.
                </p>
                <div className="mt-5">
                  <Button href="/kontakt" variant="teal" size="md">
                    Пиши ни
                  </Button>
                </div>
              </Card>
            </Reveal>
          </li>
        </ul>
      </section>

      <section className="u-wrap pb-16 sm:pb-20">
        <Reveal>
          <SectionHeading
            kicker="Формати"
            title="Формати на часовите"
            intro="Избери како најдобро ти одговара."
          />
        </Reveal>
        <FormatCards />
      </section>

      {live.length > 0 && (
        <section className="u-wrap pb-16 sm:pb-20">
          <Reveal>
            <SectionHeading
              kicker="Кус и интензивен термин"
              title={`Следни припреми за ${page.code}`}
              intro="Ако повеќе ти одговара подготовка пред испит, ова се тековните припреми."
            />
          </Reveal>
          <Reveal delay={120} className="mx-auto max-w-2xl">
            <PrepBoard
              sessions={live.slice(0, 6)}
              title={`Припреми за ${page.code}`}
            />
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

      <Faq
        items={page.faq}
        id={`${page.id}-faq`}
        className="u-wrap pb-16 sm:pb-20"
        contactCard={false}
      />

      <CtaBand topic={page.title} code={page.code} />
    </>
  );
}
