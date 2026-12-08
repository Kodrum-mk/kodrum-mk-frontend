import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import ContactButtons from "@/components/contact/ContactButtons";

/** Closing call to action: yellow card with the contact buttons. `topic` goes into the prefilled message. */
export function CtaBand({
  topic,
  code,
  title,
}: {
  topic: string;
  code?: string;
  title?: string;
}) {
  return (
    <section className="u-wrap pb-20">
      <Reveal>
        <Card tone="yellow" className="p-6 text-center sm:p-10">
          <h2 className="text-[clamp(1.6rem,3.6vw,2.4rem)] font-extrabold tracking-[-.02em] text-ink">
            {title ?? `Договори час за ${code}`}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[17px] leading-relaxed text-body">
            Јавете ни се или пишете ни, ќе ви одговориме на македонски.
          </p>
          <ContactButtons topic={topic} className="mt-6 justify-center" />
          <div className="mt-6">
            <Button href="/kontakt" variant="yellow" size="lg">
              Контакт форма
              <Arrow className="h-5 w-5" />
            </Button>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}
