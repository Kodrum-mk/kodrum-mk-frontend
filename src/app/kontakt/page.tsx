import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured";
import { ContactForm } from "@/components/kontakt/ContactForm";
import ContactIcon, { type ContactIconName } from "@/components/contact/icons";
import Arrow from "@/components/ui/Arrow";
import Card from "@/components/ui/Card";
import Faq from "@/components/ui/Faq";
import Reveal from "@/components/ui/Reveal";
import { KONTAKT_FAQ } from "@/data/faq";
import { ADDRESS, EMAIL, PHONE, SOCIALS, contactLinks } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Контакт и запишување во Скопје",
  description:
    "Контактирај го Кодрум за закажување приватен час или припрема за испит. Телефон, Viber, WhatsApp, е-пошта и контакт форма.",
  path: "/kontakt",
});

type DirectChannel = {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: ContactIconName;
  tile: string;
  external?: boolean;
};

export default function KontaktPage() {
  const links = contactLinks();
  const directChannels: DirectChannel[] = [
    {
      id: "call",
      label: "Телефон",
      value: PHONE.display,
      href: links.call,
      icon: "call",
      tile: "#008081",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "Пиши ни порака на WhatsApp",
      href: links.whatsapp,
      icon: "whatsapp",
      tile: "#16a34a",
      external: true,
    },
    {
      id: "viber",
      label: "Viber",
      value: "Пиши ни порака на Viber",
      href: links.viber,
      icon: "viber",
      tile: "#7360f2",
    },
    ...(EMAIL && links.email
      ? [
          {
            id: "email",
            label: "Е-пошта",
            value: EMAIL,
            href: links.email,
            icon: "email" as const,
            tile: "#e8590c",
          },
        ]
      : []),
  ];

  // Show Discord first so students spot the community right away
  const orderedSocials = [...SOCIALS].sort((a, b) =>
    a.id === "discord" ? -1 : b.id === "discord" ? 1 : 0,
  );

  return (
    <>
      <JsonLd data={breadcrumbLd("Контакт", "/kontakt")} />

      <section className="u-wrap pb-16 pt-6 sm:pb-20 sm:pt-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-12">
          {/* Left column: intro + unified channels card + /pripremi shortcut */}
          <Reveal>
            <p className="text-[13px] font-black uppercase tracking-[.2em] text-teal">
              Контакт
            </p>
            <h1 className="mt-3 text-balance text-[clamp(2.05rem,4.6vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-ink">
              Пиши ни или јави се — се договараме брзо
            </h1>
            <p className="mt-4 max-w-xl text-[17.5px] leading-relaxed text-body">
              Имаш прашање или сакаш да договориш приватен час? Избери го
              каналот што најмногу ти одговара или испрати порака преку формата
              — враќаме одговор во најкраток рок.
            </p>

            <Card className="relative mt-7 overflow-hidden p-5 sm:p-6">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1.5 bg-teal"
              />
              <h2 className="text-[19px] font-extrabold tracking-[-.01em] text-ink">
                Директен контакт
              </h2>

              <ul className="mt-4 space-y-2.5">
                {directChannels.map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper-2 p-3.5 transition hover:border-teal/50 hover:bg-white"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          aria-hidden
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-[0_6px_14px_-8px_rgba(30,66,74,.55)]"
                          style={{ background: c.tile }}
                        >
                          <ContactIcon name={c.icon} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-bold leading-tight text-muted">
                            {c.label}
                          </p>
                          <p className="mt-0.5 truncate text-[16px] font-extrabold leading-snug text-ink group-hover:text-teal-dk">
                            {c.value}
                          </p>
                        </div>
                      </div>
                      <Arrow className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-teal-dk" />
                    </a>
                  </li>
                ))}

                {/* Location & teaching modes */}
                <li className="flex items-center gap-3.5 rounded-2xl border border-line bg-paper-2/60 p-3.5">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-lt text-teal-dk"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
                      <circle cx="12" cy="9.5" r="2.4" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold leading-tight text-muted">
                      Локација и настава
                    </p>
                    <p className="mt-0.5 text-[15.5px] font-extrabold leading-snug text-ink">
                      {ADDRESS.line} · Во живо и онлајн
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-[13.5px] font-bold text-muted">
                  Заедница и социјални мрежи
                </p>
                <ul className="flex flex-wrap gap-2">
                  {orderedSocials.map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13.5px] font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-teal hover:text-teal-dk"
                      >
                        <ContactIcon name={s.id} className="h-4 w-4 text-teal-dk" />
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card tone="yellow" className="mt-5 p-5 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] font-extrabold leading-snug text-ink">
                    Бараш готови термини пред испитен рок?
                  </p>
                  <p className="mt-0.5 text-[14.5px] leading-snug text-body">
                    Отворените групни припреми можеш директно да ги резервираш во календарот.
                  </p>
                </div>
                <Link
                  href="/pripremi"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-yellow px-4 py-2 text-[14px] font-black text-ink shadow-[0_2px_0_#c99f00] transition hover:brightness-105"
                >
                  Види припреми
                  <Arrow className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          </Reveal>

          {/* Right column: contact form */}
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <Faq
        items={KONTAKT_FAQ}
        id="kontakt-faq"
        className="u-wrap pb-20"
        contactCard={false}
      />
    </>
  );
}
