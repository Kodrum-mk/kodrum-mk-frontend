import Image from "next/image";
import Link from "next/link";
import ContactIcon from "@/components/contact/icons";
import ContactButtons from "@/components/contact/ContactButtons";
import Arrow from "@/components/ui/Arrow";
import { PREP_FACULTIES, prepFacultyHref } from "@/data/prepFaculties";
import {
  ADDRESS,
  COURSES_URL,
  EMAIL,
  JUNIOR_URL,
  PHONE,
  SOCIALS,
} from "@/lib/site";

/** Same layout as the Kodrum Junior footer (junior-kodrum-mk SiteFooter), with this site's links. */
// href null: not offered yet, shown with a «Наскоро» chip like in the navbar.
const OFFER: { label: string; href: string | null; chip?: string }[] = [
  ...PREP_FACULTIES.map((f) => ({
    label: `Часови за ${f.label}`,
    href: prepFacultyHref(f.id),
  })),
  { label: "Приватни часови за деца", href: JUNIOR_URL, chip: "8–18 год." },
  { label: "Предмети", href: "/pripremi" },
  { label: "Промо пакети", href: "/promo-paketi" },
  { label: "Курсеви", href: COURSES_URL },
];

const LINKS = [
  { label: "За нас", href: "/za-nas" },
  { label: "Стани тутор", href: "/stani-tutor" },
  { label: "Контакт", href: "/kontakt" },
  { label: "ЧПП", href: "/cpp" },
  { label: "Помош", href: "/help" },
  { label: "Политика за приватност", href: "/privatnost" },
  { label: "Услови за користење", href: "/uslovi" },
];

/** A footer link: dark text, teal on hover. */
const linkCls =
  "group inline-flex items-center gap-2 text-[15.5px] font-semibold text-ink transition hover:text-teal";
const tileCls =
  "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-lt text-teal-dk";

function Heading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-[12px] font-black uppercase tracking-[.16em] text-muted">
      {children}
    </h2>
  );
}

/** Footer as a rounded light card: question strip, brand and socials, two link columns, contact, bottom bar. */
export function Footer() {
  return (
    <footer className="bg-paper-2 px-3 pb-6 pt-14 sm:px-4 sm:pb-8">
      <div className="mx-auto max-w-[1200px] overflow-hidden rounded-[32px] border border-line bg-white shadow-[0_24px_60px_-40px_rgba(30,66,74,.45)]">
        {/* question strip */}
        <div className="flex flex-col items-start gap-4 border-b border-line bg-yellow-lt px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-center gap-4">
            <span
              aria-hidden
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-yellow text-ink shadow-[0_3px_0_#c99f00]"
            >
              <ContactIcon name="chat" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[18px] font-extrabold leading-tight text-ink">Имате прашање?</p>
              <p className="mt-0.5 text-[15px] text-body">
                Јавете ни се или пишете ни, ќе ви одговориме на македонски.
              </p>
            </div>
          </div>
          <Link
            href="/kontakt"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-yellow px-6 py-3.5 text-[15px] font-black uppercase tracking-wide text-ink shadow-[0_5px_0_#c99f00] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#c99f00]"
          >
            Контакт
            <Arrow className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-10 px-6 py-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.2fr_1.6fr_1fr_1.2fr] lg:gap-8">
          {/* brand */}
          <div>
            <Link href="/" aria-label="Кодрум, почетна страница" className="inline-block">
              <Image src="/logo.png" alt="Кодрум" width={703} height={229} className="h-10 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-body">
              Приватни часови и припреми за испити за студенти во Скопје, во живо или онлајн.
            </p>
            <ul className="mt-5 flex gap-2.5">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper-2 text-ink transition hover:-translate-y-0.5 hover:border-teal hover:bg-teal hover:text-white"
                  >
                    <ContactIcon name={s.id} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-offer">
            <Heading id="footer-offer">Понуда</Heading>
            <ul className="mt-4 space-y-3">
              {OFFER.map((l) => (
                <li key={l.label}>
                  {l.href === null ? (
                    <span aria-disabled="true" className="inline-flex items-center gap-2 text-[15.5px] font-semibold text-muted">
                      {l.label}
                      <span className="rounded-full bg-yellow px-2 py-0.5 text-[10.5px] font-black uppercase leading-none tracking-wide text-ink">
                        Наскоро
                      </span>
                    </span>
                  ) : (
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                    {l.chip && (
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-paper-3 px-2 py-0.5 text-[12px] font-bold text-muted transition group-hover:bg-teal-lt group-hover:text-teal-dk">
                        {l.chip}
                      </span>
                    )}
                  </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-links">
            <Heading id="footer-links">Кодрум</Heading>
            <ul className="mt-4 space-y-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Heading>Контакт</Heading>
            <ul className="mt-4 space-y-4 text-[15.5px]">
              <li>
                <a
                  href={`tel:${PHONE.e164}`}
                  className="group flex items-center gap-3 font-semibold text-ink transition hover:text-teal"
                >
                  <span aria-hidden className={tileCls}>
                    <ContactIcon name="call" className="h-5 w-5" />
                  </span>
                  <span>
                    {PHONE.display}
                    <span className="block text-[13px] font-semibold text-muted group-hover:text-teal">
                      Повикајте нè
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <ContactButtons skip={["call", "email", "discord"]} iconOnly />
              </li>
              {EMAIL && (
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-3 break-all font-semibold text-ink transition hover:text-teal"
                  >
                    <span aria-hidden className={tileCls}>
                      <ContactIcon name="email" className="h-5 w-5" />
                    </span>
                    {EMAIL}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-3 font-semibold text-ink">
                <span aria-hidden className={tileCls}>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                    <path
                      d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.9" />
                  </svg>
                </span>
                {ADDRESS.line}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 sm:px-10">
          <p className="text-[13.5px] text-muted">
            © {new Date().getFullYear()} Kodrum. Сите права се задржани.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13.5px] font-bold text-ink transition hover:border-teal hover:bg-teal hover:text-white"
          >
            Назад горе
            <Arrow className="h-4 w-4 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
