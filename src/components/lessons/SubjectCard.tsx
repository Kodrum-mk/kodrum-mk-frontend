import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import { cn } from "@/utils/cn";

/** A subject card needs a name; the link, language and topics are optional (some faculties only list names). */
export type CardSubject = {
  name: string;
  slug?: string;
  language?: string;
  topics?: string[];
};

const ACCENTS = ["bg-teal", "bg-yellow", "bg-ink", "bg-teal-dk"];

/**
 * Same card as the faculty cards on the home page: coloured top bar, big name, teal-dot topics. The whole
 * card is the link (stretched from the heading), so its accessible name is just the subject name.
 */
export function SubjectCard({
  subject,
  index,
  base,
}: {
  subject: CardSubject;
  index: number;
  base?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-line bg-white p-6 shadow-[0_24px_50px_-40px_rgba(30,66,74,.6)]",
        subject.slug &&
          "transition hover:-translate-y-1 hover:border-teal focus-within:border-teal focus-within:ring-4 focus-within:ring-teal/20",
      )}
    >
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-1.5 ${ACCENTS[index % ACCENTS.length]}`}
      />
      <h3 className="text-[22px] font-extrabold leading-tight tracking-[-.02em] text-ink">
        {subject.slug && base ? (
          <Link
            href={`${base}/${subject.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {subject.name}
          </Link>
        ) : (
          subject.name
        )}
      </h3>
      {subject.language && (
        <p className="mt-2 inline-block self-start rounded-full bg-teal-lt px-3 py-0.5 text-[13px] font-bold text-teal-dk">
          {subject.language}
        </p>
      )}
      {subject.topics && (
        <ul className="mt-4 space-y-2.5">
          {subject.topics.slice(0, 5).map((t) => (
            <li
              key={t}
              className="flex items-start gap-3 text-[15px] leading-snug text-body"
            >
              <span
                aria-hidden
                className="mt-[.5em] h-2 w-2 shrink-0 rounded-full bg-teal"
              />
              {t}
            </li>
          ))}
        </ul>
      )}
      {subject.slug && (
        <span
          aria-hidden
          className="mt-auto flex items-center gap-2 pt-5 text-[15px] font-extrabold text-teal-dk"
        >
          Повеќе
          <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      )}
    </article>
  );
}
