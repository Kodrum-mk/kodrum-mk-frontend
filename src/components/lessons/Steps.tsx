import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { FINKI_STEPS } from "@/data/finkiSubjects";

/** "Како функционира": three numbered steps. */
export function Steps() {
  return (
    <section className="u-wrap pb-16 sm:pb-20" aria-labelledby="finki-steps">
      <Reveal>
        <SectionHeading
          kicker="Чекор по чекор"
          title="Како функционира"
          intro="Од прашањето до првиот час, без компликации."
        />
      </Reveal>
      <ol id="finki-steps" className="grid gap-5 md:grid-cols-3">
        {FINKI_STEPS.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 120} className="h-full">
              <Card className="h-full p-6 sm:p-7">
                <span
                  aria-hidden
                  className="grid h-11 w-11 place-items-center rounded-full bg-yellow text-[19px] font-black text-ink shadow-[0_3px_0_#c99f00]"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-[21px] font-extrabold tracking-[-.01em] text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-body">
                  {s.text}
                </p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
