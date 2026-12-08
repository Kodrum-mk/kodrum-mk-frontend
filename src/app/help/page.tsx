import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured";
import { Book, CalendarDays, CreditCard, MonitorPlay } from "lucide-react";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactButtons from "@/components/contact/ContactButtons";
import { FINKI_STEPS } from "@/data/finkiSubjects";
import { CPP_FAQ } from "@/data/faq";

export const metadata: Metadata = pageMeta({
  title: "Помош: закажување часови, припреми и плаќање",
  description:
    "Како се закажува приватен час, како се пријавуваш за припрема, како изгледа онлајн наставата и како се плаќа во Кодрум.",
  path: "/help",
});

// Answers reuse the FAQ wording so the two pages never disagree.
const answer = (q: string) => CPP_FAQ.find((f) => f.q === q)?.a ?? "";

type Topic = {
  Icon: typeof Book;
  title: string;
  points: string[];
  links: { label: string; href: string }[];
};

/** Draft built only from facts already on the site (FAQ, steps, signup form); the owner should review it. */
const topics: Topic[] = [
  {
    Icon: Book,
    title: "Закажување приватен час",
    points: FINKI_STEPS.map((s) => `${s.title}: ${s.text}`),
    links: [
      { label: "Приватни часови за ФИНКИ", href: "/privatni-casovi-finki" },
      { label: "Контакт", href: "/kontakt" },
    ],
  },
  {
    Icon: CalendarDays,
    title: "Пријава за припрема",
    points: [
      "Отвори ја страницата Припреми, избери ја припремата по твојот предмет и кликни „Пријави се“.",
      "Во формата внеси ги твоите податоци и Discord корисничко име. Ќе те контактираме со потврда и детали.",
      answer("Каков е распоредот на припремата?"),
      answer("Каде се одржуваат физичките припреми?"),
    ],
    links: [{ label: "Активни предмети и календар", href: "/pripremi" }],
  },
  {
    Icon: MonitorPlay,
    title: "Онлајн настава",
    points: [
      answer("Дали можам да посетувам припрема онлајн?"),
      "Онлајн часовите се одвиваат преку видео повик, со дигитална табла и споделување екран.",
      "Во нашата Discord заедница ги добиваш новостите и можеш да поставиш прашање.",
    ],
    links: [{ label: "Често поставувани прашања", href: "/cpp" }],
  },
  {
    Icon: CreditCard,
    title: "Плаќање и откажување",
    points: [
      answer("Кога е плаќањето?"),
      answer("Дали можам да се откажам по запишување?"),
      answer("Дали постои попуст за студенти?"),
    ],
    links: [{ label: "Промо пакети", href: "/promo-paketi" }],
  },
];

export default function HelpPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Помош", "/help")} />
      <div className="u-wrap pb-20 pt-6 sm:pt-10">
        <SectionHeading
          as="h1"
          title="Помош"
          intro="Сè што треба да знаеш за закажување часови, пријава за припрема, онлајн наставата и плаќањето. Ако не најдеш одговор, пиши ни."
          className="mb-10 max-w-2xl"
        />

        <div className="mb-16 grid grid-cols-1 gap-5 md:grid-cols-2">
          {topics.map((topic, i) => (
            <Reveal key={topic.title} delay={i * 80}>
              <Card as="section" className="h-full sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-lt text-teal-dk"
                  >
                    <topic.Icon className="h-6 w-6" />
                  </span>
                  <h2 className="text-[21px] font-extrabold text-ink">{topic.title}</h2>
                </div>
                <ul className="space-y-2.5">
                  {topic.points.filter(Boolean).map((p) => (
                    <li key={p} className="flex gap-2.5 text-[16px] leading-relaxed text-body">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {topic.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="inline-flex items-center gap-1.5 text-[16px] font-extrabold text-teal-dk underline-offset-4 hover:underline"
                      >
                        {l.label}
                        <Arrow className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>

        <Card tone="yellow" className="mx-auto max-w-3xl text-center sm:p-10">
          <h2 className="mb-2 text-[24px] font-extrabold text-ink">
            Не го најде одговорот?
          </h2>
          <p className="mb-6 text-[17px] text-body">
            Јави ни се или пиши ни, ќе ти одговориме на македонски.
          </p>
          <ContactButtons className="justify-center" />
        </Card>
      </div>
    </>
  );
}
