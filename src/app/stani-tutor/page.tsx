import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured";
import { TUTOR_BENEFITS, TUTOR_FAQ, TUTOR_INTRO, TUTOR_STEPS } from "@/data/tutors";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import CheckTile from "@/components/ui/CheckTile";
import Faq from "@/components/ui/Faq";
import Reveal from "@/components/ui/Reveal";
import { TutorForm } from "@/components/tutors/TutorForm";

export const metadata: Metadata = pageMeta({
  title: "Стани тутор во Кодрум",
  description:
    "Пријави се како тутор или инструктор во Кодрум: остави ги контактот, предметите и факултетот, а ние ќе ти се јавиме за повеќе информации.",
  path: "/stani-tutor",
});

export default function StaniTutorPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Стани тутор", "/stani-tutor")} />

      <section className="u-wrap pb-14 pt-6 sm:pb-20 sm:pt-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">За тутори и инструктори</p>
          <h1 className="mt-3 text-balance text-[clamp(2.2rem,5.6vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-ink">
            Стани тутор во Кодрум
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[18px] leading-relaxed text-body sm:text-[19px]">{TUTOR_INTRO}</p>
          <div className="mt-8">
            <Button href="#prijava" variant="yellow" size="lg">Пријави се</Button>
          </div>
        </Reveal>
      </section>

      <section className="u-wrap pb-16 sm:pb-20" aria-labelledby="tutor-benefits">
        <Reveal>
          <SectionHeading kicker="Зошто со нас" title="Што добиваш" />
        </Reveal>
        <ul id="tutor-benefits" className="grid gap-5 sm:grid-cols-2">
          {TUTOR_BENEFITS.map((b, i) => (
            <li key={b.title}>
              <Reveal delay={i * 100} className="h-full">
                <Card className="h-full p-6">
                  <div className="flex items-start gap-3">
                    <CheckTile />
                    <div>
                      <h3 className="text-[20px] font-extrabold leading-tight tracking-[-.01em] text-ink">{b.title}</h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-body">{b.text}</p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="u-wrap pb-16 sm:pb-20" aria-labelledby="tutor-steps">
        <Reveal>
          <SectionHeading kicker="Чекор по чекор" title="Како функционира" />
        </Reveal>
        <ol id="tutor-steps" className="grid gap-5 md:grid-cols-3">
          {TUTOR_STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 120} className="h-full">
                <Card className="h-full p-6 sm:p-7">
                  <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full bg-yellow text-[19px] font-black text-ink shadow-[0_3px_0_#c99f00]">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[21px] font-extrabold tracking-[-.01em] text-ink">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-body">{s.text}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="prijava" className="u-wrap scroll-mt-28 pb-16 sm:pb-20">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <SectionHeading kicker="Пријава" title="Пополни ја пријавата" intro="Ќе ти се јавиме за повеќе информации." />
          </Reveal>
          <Reveal delay={100}>
            <TutorForm />
          </Reveal>
        </div>
      </section>

      <Faq items={TUTOR_FAQ} id="tutor-faq" contactCard={false} className="u-wrap pb-16 sm:pb-24" />
    </>
  );
}
