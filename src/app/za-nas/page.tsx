import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, ORG_ID } from "@/lib/structured";
import { SITE_URL, JUNIOR_URL } from "@/lib/site";
import {
  ABOUT_ADVANTAGES,
  ABOUT_FACTS,
  ABOUT_STORY,
  TEAM,
} from "@/data/team";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { CtaBand } from "@/components/lessons/CtaBand";

export const metadata: Metadata = pageMeta({
  title: "За нас: тимот и приказната зад Кодрум",
  description:
    "Запознај го Кодрум: тим од инженери во Скопје кои им помагаат на студентите да ги совладаат најтешките предмети и испити преку пракса и менторство.",
  path: "/za-nas",
});

const ACCENTS = ["bg-teal", "bg-yellow", "bg-ink", "bg-teal-dk"];

const icons = [
  // target: real exam tasks
  <>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" />
  </>,
  // person: mentors
  <>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6" />
  </>,
  // layers: formats
  <>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </>,
  // chat: support
  <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />,
];

const aboutLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "За нас",
  url: `${SITE_URL}/za-nas`,
  inLanguage: "mk",
  about: { "@id": ORG_ID },
};

export default function ZaNasPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("За нас", "/za-nas")} />
      <JsonLd data={aboutLd} />

      {/* Split Hero: human story on the left, visual snapshot card on the right */}
      <section className="u-wrap pb-16 pt-6 sm:pb-20 sm:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          <Reveal className="text-center lg:text-left">
            <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">
              За нас
            </p>
            <h1 className="mt-3 text-balance text-[clamp(2.05rem,4.6vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-ink">
              Го создадовме местото што нам ни фалеше додека студиравме
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17.5px] leading-relaxed text-body sm:text-[18.5px] lg:mx-0">
              {ABOUT_STORY[0]}
            </p>
            <p className="mx-auto mt-3.5 max-w-xl text-[16.5px] leading-relaxed text-body sm:text-[17.5px] lg:mx-0">
              {ABOUT_STORY[1]}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button href="#tim" variant="teal" size="lg">
                Запознај го тимот
                <Arrow className="h-5 w-5" />
              </Button>
              <Button href="/kontakt" variant="outline" size="lg">
                Пиши ни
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
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <div>
                  <p className="text-[12px] font-black uppercase tracking-[.18em] text-teal">
                    Скопје · Во живо и онлајн
                  </p>
                  <h2 className="mt-0.5 text-[22px] font-extrabold leading-tight tracking-[-.015em] text-ink sm:text-[24px]">
                    Кодрум одблиску
                  </h2>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_FACTS.map((f) => (
                  <div
                    key={f.value}
                    className="rounded-2xl border border-line bg-paper-2 p-4"
                  >
                    <dt className="text-[19px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                      {f.value}
                    </dt>
                    <dd className="mt-1 text-[13.5px] font-semibold leading-snug text-muted">
                      {f.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-yellow bg-yellow-lt px-4 py-3.5">
                <span
                  aria-hidden
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-yellow text-[13px] font-black text-ink"
                >
                  ★
                </span>
                <p className="text-[14.5px] font-semibold leading-snug text-ink">
                  Од првите програмски чекори во <strong>Kodrum Junior</strong>{" "}
                  (8–18 год.) до најтешките факултетски испити.
                </p>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Philosophy / How we teach */}
      <section className="u-wrap pb-16 sm:pb-20" aria-labelledby="approach-heading">
        <Reveal>
          <SectionHeading
            kicker="Нашиот пристап"
            title="Како изгледа учењето со нас"
            intro="Без непотребно комплицирање — секој час е осмислен да ти даде јасност и сигурност пред испит."
          />
        </Reveal>
        <ul id="approach-heading" className="grid gap-5 md:grid-cols-2">
          {ABOUT_ADVANTAGES.map((a, i) => (
            <li key={a.title}>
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
                      {icons[i]}
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-body">
                      {a.text}
                    </p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Team */}
      <section
        id="tim"
        className="u-wrap scroll-mt-28 pb-16 sm:pb-20"
        aria-labelledby="team"
      >
        <Reveal>
          <SectionHeading
            kicker="Тимот"
            title="Луѓето зад Кодрум"
            intro="Инженери од индустријата кои секојдневно работат во струката и го пренесуваат своето практично знаење."
          />
        </Reveal>
        <ul id="team" className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {TEAM.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 4) * 80} className="h-full">
                <Card className="flex h-full flex-col overflow-hidden p-3 text-center transition hover:-translate-y-1 hover:border-teal/50">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-line/80 bg-gradient-to-b from-paper-2 via-paper-2 to-paper-3/80">
                    <Image
                      src={p.photo}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 260px, 45vw"
                      quality={90}
                      className="object-contain object-bottom mix-blend-multiply"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center px-2 pb-2 pt-3.5">
                    <h3 className="text-[17px] font-extrabold leading-snug text-ink sm:text-[18.5px]">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[13.5px] font-bold leading-snug text-teal-dk sm:text-[14.5px]">
                      {p.role}
                    </p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Ecosystem: Kodrum Junior + Become a Tutor */}
      <section className="u-wrap pb-16 sm:pb-20" aria-label="Повеќе од Кодрум">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <Card className="relative flex h-full flex-col overflow-hidden p-6 sm:p-8">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1.5 bg-yellow"
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex rounded-full bg-yellow-lt px-3 py-1 text-[12.5px] font-extrabold text-ink ring-1 ring-yellow">
                  8–18 години · Аеродром, Скопје
                </span>
              </div>
              <h2 className="mt-4 text-[24px] font-extrabold leading-tight tracking-[-.015em] text-ink">
                Kodrum Junior
              </h2>
              <p className="mt-2.5 text-[16.5px] leading-relaxed text-body">
                Делот од Кодрум наменет за деца и тинејџери, каде во мали групи
                учат програмирање, логика и дигитални вештини преку игри и
                вистински проекти.
              </p>
              <div className="mt-auto pt-6">
                <Button href={JUNIOR_URL} variant="yellow" size="md">
                  Посети Kodrum Junior
                  <Arrow className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={120} className="h-full">
            <Card
              tone="teal"
              className="flex h-full flex-col p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex rounded-full bg-white px-3 py-1 text-[12.5px] font-extrabold text-teal-dk ring-1 ring-teal/25">
                  Отворена пријава
                </span>
              </div>
              <h2 className="mt-4 text-[24px] font-extrabold leading-tight tracking-[-.015em] text-ink">
                Сакаш да бидеш дел од тимот?
              </h2>
              <p className="mt-2.5 text-[16.5px] leading-relaxed text-body">
                Секогаш бараме одлични студенти, демонстранти и инженери кои
                знаат јасно да го пренесат знаењето и сакаат да им помогнат на
                помладите колеги.
              </p>
              <div className="mt-auto pt-6">
                <Button href="/stani-tutor" variant="teal" size="md">
                  Стани тутор
                  <Arrow className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      <CtaBand topic="Кодрум" title="Имаш прашање? Пиши ни" />
    </>
  );
}
