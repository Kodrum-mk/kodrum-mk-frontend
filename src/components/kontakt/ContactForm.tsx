"use client";

import type { FormEvent } from "react";
import { useState, useRef } from "react";
import Link from "next/link";
import { trackEvent } from "@/utils/analytics";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
};

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
  consent: false,
  website: "",
};

const inputCls =
  "w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-muted/70 focus:border-teal focus:ring-4 focus:ring-teal/20";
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
        message: "Пораката е испратена. Ќе ви одговориме наскоро!",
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

  return (
    <div className="rounded-3xl border-2 border-line bg-white p-6 shadow-[0_24px_60px_-34px_rgba(30,66,74,.5)] sm:p-8">
      <h2 className="mb-6 text-[26px] font-extrabold tracking-[-.01em] text-ink">
        Испрати порака
      </h2>
      <form
        className="space-y-5"
        onSubmit={handleSubmit}
        onFocus={trackFormStart}
        onClick={trackFormStart}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          <label htmlFor="contact-subject" className={labelCls}>
            Тема
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            maxLength={150}
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            placeholder="На пр. часови по Структурно програмирање"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className={labelCls}>
            Порака *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={2000}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Напиши ни кој предмет те интересира и кога ти одговара."
            className={`${inputCls} resize-none`}
          />
        </div>

        {/* honeypot: hidden from people and assistive tech, bots fill it */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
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
            Се согласувам Кодрум да ги користи овие податоци за да ми одговори на пораката.{" "}
            <Link href="/privatnost" className="font-bold text-teal-dk underline underline-offset-2">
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
