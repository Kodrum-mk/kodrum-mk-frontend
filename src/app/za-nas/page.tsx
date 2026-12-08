import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, ORG_ID } from "@/lib/structured";
import { SITE_URL, JUNIOR_URL } from "@/lib/site";
import { ABOUT_ADVANTAGES, ABOUT_MISSION, TEAM } from "@/data/team";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { CtaBand } from "@/components/lessons/CtaBand";

export const metadata: Metadata = pageMeta({
  title: "За нас: тимот и менторите на Кодрум",
  description:
    "Запознај го Кодрум: образовна платформа за испитна подготовка во Скопје, нејзината мисија, предностите и тимот зад неа.",
  path: "/za-nas",
});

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

      <section className="u-wrap pb-14 pt-6 sm:pb-20 sm:pt-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">
            За нас
          </p>
          <h1 className="mt-3 text-balance text-[clamp(2.2rem,5.6vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-ink">
            Ги подготвуваме студентите да ги положат најтешките испити
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[18px] leading-relaxed text-body sm:text-[19px]">
            {ABOUT_MISSION}
          </p>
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
      </section>

      <section className="u-wrap pb-16 sm:pb-20">
        <Reveal>
          <SectionHeading kicker="Предности" title="Зошто Кодрум" />
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {ABOUT_ADVANTAGES.map((a, i) => (
            <li key={a.title}>
              <Reveal delay={i * 100} className="h-full">
                <Card className="h-full p-6">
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
                      {icons[i]}
                    </svg>
                  </span>
                  <h3 className="mt-4 text-[20px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-body">
                    {a.text}
                  </p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="u-wrap pb-16 sm:pb-20" aria-labelledby="team">
        <Reveal>
          <SectionHeading kicker="Луѓето" title="Тимот" />
        </Reveal>
        <ul id="team" className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {TEAM.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 4) * 80} className="h-full">
                <Card className="h-full overflow-hidden p-0 text-center">
                  <div className="relative aspect-square bg-white">
                    <Image
                      src={p.photo}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 280px, 45vw"
                      quality={90}
                      className="object-cover"
                    />
                  </div>
                  <div className="px-4 pb-5 pt-4">
                    <h3 className="text-[18px] font-extrabold leading-tight text-ink">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[15px] font-bold leading-snug text-teal-dk">
                      {p.role}
                    </p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="u-wrap pb-16 sm:pb-20">
        <Reveal>
          <Card tone="yellow" className="p-6 sm:p-8 md:flex md:items-center md:justify-between md:gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[24px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                Kodrum Junior
              </h2>
              <p className="mt-2 text-[17px] leading-relaxed text-body">
                Делот од Kodrum за деца и тинејџери од 8 до 18 години, каде во
                мали групи во Аеродром, Скопје, учат програмирање, логика и
                дигитални вештини преку игри и вистински проекти.
              </p>
            </div>
            <div className="mt-5 shrink-0 md:mt-0">
              <Button href={JUNIOR_URL} variant="yellow" size="lg">
                Посети Kodrum Junior
                <Arrow className="h-5 w-5" />
              </Button>
            </div>
          </Card>
        </Reveal>
      </section>

      <CtaBand topic="Кодрум" title="Разговарај со нас" />
    </>
  );
}
