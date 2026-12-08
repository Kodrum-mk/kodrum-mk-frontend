import type { FacultyPage } from "@/data/facultyPages";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { SubjectCard } from "./SubjectCard";
import { cn } from "@/utils/cn";

/** Subject grid for a faculty: heading, subject cards, and the "other subject" contact card. */
export function SubjectsSection({
  page,
}: {
  page: Pick<
    FacultyPage,
    "id" | "path" | "subjects" | "subjectsIntro" | "columns"
  >;
}) {
  return (
    <section
      className="u-wrap pb-16 sm:pb-20"
      aria-labelledby={`${page.id}-subjects`}
    >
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
          "grid gap-5 sm:auto-rows-fr sm:grid-cols-2",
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
  );
}
