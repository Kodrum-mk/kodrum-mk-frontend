import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { FINKI_FORMATS } from "@/data/finkiSubjects";

const icons = [
  // pin: live in Skopje
  <>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>,
  // video: online
  <>
    <rect x="3" y="6" width="13" height="12" rx="3" />
    <path d="m16 10.5 5-3v9l-5-3" />
  </>,
  // layers: hybrid
  <>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </>,
];

/** The three class formats as cards with an icon tile, in the style of the home page boards. */
export function FormatCards() {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {FINKI_FORMATS.map((f, i) => (
        <li key={f.name}>
          <Reveal delay={i * 100} className="h-full">
            <Card as="div" className="h-full p-6">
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
              <h3 className="mt-4 text-[21px] font-extrabold tracking-[-.01em] text-ink">
                {f.name}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-body">
                {f.text}
              </p>
            </Card>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
