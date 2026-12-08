"use client";

import type { FormEvent, ReactNode } from "react";
import { useState, useRef } from "react";
import Link from "next/link";
import { trackEvent } from "@/utils/analytics";
import { cn } from "@/utils/cn";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
};

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "Приватен час",
  message: "",
  consent: false,
  website: "",
};

const TOPICS: {
  label: string;
  placeholder: string;
  icon: ReactNode;
}[] = [
  {
    label: "Приватен час",
    placeholder:
      "Напиши ни за кој предмет ти треба час, дали сакаш 1-на-1 или мала група и кога ти одговара.",
    icon: (
      <>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        <path d="m9 9.5 2 2 4-4" />
      </>
    ),
  },
  {
    label: "Припрема за испит",
    placeholder:
      "Напиши ни за кој предмет и испитен рок се интересираш.",
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="3" />
        <path d="M8 3v4M16 3v4M3.5 10h17" />
      </>
    ),
  },
  {
    label: "Промо пакет",
    placeholder:
      "Напиши ни кои предмети сакаш да ги комбинираш во промо пакет.",
    icon: (
      <>
        <path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l8.58-8.58a1 1 0 0 0 0-1.42Z" />
        <circle cx="7" cy="7" r="1.25" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "Општо прашање",
    placeholder:
      "Напиши ни го твоето прашање и ќе ти одговориме во најкраток рок.",
    icon: (
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    ),
  },
];

const DEFAULT_PLACEHOLDER =
  "Напиши ни кој предмет те интересира, за кој рок се спремаш и кога ти одговара.";

const inputCls =
  "w-full rounded-2xl border-2 border-line bg-paper-2/60 px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-muted/70 focus:border-teal focus:bg-white focus:ring-4 focus:ring-teal/20";
const labelCls = "mb-1.5 block text-[15px] font-bold text-ink";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const hasTrackedStart = useRef(false);

  function trackFormStart() {
    if (hasTrackedStart.current) return;
    hasTrackedStart.current = true;
    trackEvent("contact_form_start", { form_name: "contact" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      if (!isValidEmail(form.email)) {
        throw new Error("Внесете валидна е-пошта.");
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || "Неуспешно испраќање.");
      }

      setForm(initialState);
      setStatus({
        type: "success",
        message: "Пораката е испратена. Ќе ти одговориме наскоро!",
      });
      trackEvent("contact_form_submit", { form_name: "contact" });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Неуспешно испраќање.",
      });
      trackEvent("contact_form_error", { form_name: "contact" });
    } finally {
      setIsSubmitting(false);
    }
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function pickTopic(topic: string) {
    trackFormStart();
    setForm((current) => ({
      ...current,
      subject: current.subject === topic ? "" : topic,
    }));
  }

  const activePlaceholder =
    TOPICS.find((t) => t.label === form.subject)?.placeholder ??
    DEFAULT_PLACEHOLDER;

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-line bg-white p-6 shadow-[0_24px_60px_-34px_rgba(30,66,74,.5)] sm:p-8">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1.5 bg-teal"
      />

      <div className="mb-6 flex items-center gap-3.5">
        <span
          aria-hidden
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-lt text-teal-dk"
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
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </span>
        <div>
          <p className="text-[12px] font-black uppercase tracking-[.18em] text-teal">
            Брз одговор
          </p>
          <h2 className="mt-0.5 text-[23px] font-extrabold leading-tight tracking-[-.015em] text-ink sm:text-[25px]">
            Испрати порака
          </h2>
        </div>
      </div>

      <form
        className="space-y-5"
        onSubmit={handleSubmit}
        onFocus={trackFormStart}
        onClick={trackFormStart}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-first" className={labelCls}>
              Име *
            </label>
            <input
              id="contact-first"
              name="firstName"
              type="text"
              required
              autoComplete="given-name"
              maxLength={80}
              value={form.firstName}
              onChange={(e) => updateField("firstName", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="contact-last" className={labelCls}>
              Презиме *
            </label>
            <input
              id="contact-last"
              name="lastName"
              type="text"
              required
              autoComplete="family-name"
              maxLength={80}
              value={form.lastName}
              onChange={(e) => updateField("lastName", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className={labelCls}>
              Е-пошта *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={120}
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="ime@email.com"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className={labelCls}>
              Телефон / Viber{" "}
              <span className="font-semibold text-muted">(опционално)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="07x xxx xxx"
              className={inputCls}
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 block text-[15px] font-bold text-ink">
            За што ни пишуваш?
          </legend>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
            {TOPICS.map(({ label, icon }) => {
              const active = form.subject === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => pickTopic(label)}
                  className={cn(
                    "group flex items-center justify-between gap-2.5 rounded-2xl border-2 px-3.5 py-2.5 text-left transition outline-none focus-visible:ring-4 focus-visible:ring-teal/20",
                    active
                      ? "border-teal bg-teal-lt/55 shadow-[0_6px_16px_-12px_rgba(0,128,129,.5)]"
                      : "border-line bg-paper-2/60 hover:border-teal/50 hover:bg-white",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-xl transition",
                        active
                          ? "bg-teal text-white"
                          : "border border-line bg-white text-teal-dk group-hover:border-teal/40",
                      )}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {icon}
                      </svg>
                    </span>
                    <span className="truncate text-[14.5px] font-extrabold text-ink">
                      {label}
                    </span>
                  </span>

                  <span
                    aria-hidden
                    className={cn(
                      "grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition",
                      active
                        ? "border-teal bg-teal text-white"
                        : "border-line bg-white group-hover:border-teal/50",
                    )}
                  >
                    {active && (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor="contact-message" className={labelCls}>
            Порака *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            maxLength={2000}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder={activePlaceholder}
            className={`${inputCls} resize-none`}
          />
        </div>

        {/* honeypot: hidden from people and assistive tech, bots fill it */}
        <div
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <label className="flex items-start gap-3 text-[15px] leading-snug text-body">
          <input
            type="checkbox"
            required
            checked={form.consent}
            onChange={(e) => updateField("consent", e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-teal"
          />
          <span>
            Се согласувам Кодрум да ги користи овие податоци за да ми одговори
            на пораката.{" "}
            <Link
              href="/privatnost"
              className="font-bold text-teal-dk underline underline-offset-2"
            >
              Политика за приватност
            </Link>
          </span>
        </label>

        {/* always in the DOM so screen readers announce the message when it appears */}
        <div aria-live="polite">
          {status && (
            <div
              role={status.type === "error" ? "alert" : undefined}
              className={`rounded-2xl border-2 px-4 py-3 text-[16px] font-semibold text-ink ${
                status.type === "success"
                  ? "border-teal/30 bg-teal-lt"
                  : "border-yellow bg-yellow-lt"
              }`}
            >
              {status.message}
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-teal px-6 py-4 text-[16px] font-black tracking-wide text-white shadow-[0_4px_0_var(--color-teal-dk)] outline-none transition hover:translate-y-0.5 hover:shadow-[0_2px_0_var(--color-teal-dk)] focus-visible:ring-4 focus-visible:ring-teal-dk focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Се испраќа..." : "Испрати порака"}
        </button>
      </form>
    </div>
  );
}
