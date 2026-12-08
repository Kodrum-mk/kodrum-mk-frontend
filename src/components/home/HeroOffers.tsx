import Link from "next/link";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import Arrow from "@/components/ui/Arrow";
import { COURSES_URL } from "@/lib/site";

type Offer = {
  title: string;
  text: string;
  href: string | null;
  cta: string;
};

const offers: Offer[] = [
  {
    title: "Предмети",
    text: "Во живо или онлајн во мали групи, на однапред одредени датуми по 2-3 часа дневно.",
    href: "/pripremi",
    cta: "Види ги предметите",
  },
  {
    title: "Онлајн курсеви",
    text: "Видео материјали и задачи достапни во секое време, со поддршка од инструкторот.",
    href: COURSES_URL,
    cta: "Види ги курсевите",
  },
  {
    title: "Индивидуални Часови",
    text: "Индивидуални 1-на-1 или мали групи во Скопје и онлајн, со задачи од минати сесии.",
    href: "/kontakt",
    cta: "Договори час",
  },
];

/** The three ways to learn, as a compact row right under the hero. */
export function HeroOffers() {
  return (
    <section className="u-wrap pb-14 sm:pb-20" aria-label="Што нудиме">
      <ul className="grid gap-5 md:grid-cols-3">
        {offers.map((o, i) => (
          <li key={o.title}>
            <Reveal delay={i * 100} className="h-full">
              <Card className="flex h-full flex-col p-6">
                <h2 className="text-[21px] font-extrabold leading-tight tracking-[-.01em] text-ink">
                  {o.title}
                </h2>
                <p className="mt-2 flex-1 text-[16px] leading-relaxed text-body">
                  {o.text}
                </p>
                {o.href ? (
                  <Link
                    href={o.href}
                    data-analytics-subject={o.title}
                    className="mt-4 inline-flex items-center gap-1.5 text-[16px] font-extrabold text-teal-dk transition hover:text-teal"
                  >
                    {o.cta}
                    <Arrow className="h-4 w-4" />
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="mt-4 inline-flex w-fit rounded-full bg-yellow px-3 py-1 text-[12px] font-black uppercase tracking-wide text-ink"
                  >
                    {o.cta}
                  </span>
                )}
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
