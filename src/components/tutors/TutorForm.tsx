"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/utils/analytics";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subjects: string;
  faculty: string;
  note: string;
  consent: boolean;
  website: string; // honeypot
};

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subjects: "",
  faculty: "",
  note: "",
  consent: false,
  website: "",
};

const inputCls =
  "w-full rounded-2xl border-2 border-line bg-paper-2/60 px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-muted/70 focus:border-teal focus:bg-white focus:ring-4 focus:ring-teal/20";
const labelCls = "mb-1.5 block text-[15px] font-bold text-ink";

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export function TutorForm() {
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
    trackEvent("tutor_form_start", { form_name: "tutor" });
  }

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((c) => ({ ...c, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    try {
      if (!isValidEmail(form.email)) throw new Error("Внесете валиден email.");
      const response = await fetch("/api/tutors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok)
        throw new Error(payload.error || "Неуспешно испраќање.");
      setForm(initialState);
      setStatus({
        type: "success",
        message: "Пријавата е испратена. Ќе те контактираме наскоро!",
      });
      trackEvent("tutor_form_submit", { form_name: "tutor" });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Неуспешно испраќање.",
      });
      trackEvent("tutor_form_error", { form_name: "tutor" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-line bg-white p-6 shadow-[0_24px_60px_-34px_rgba(30,66,74,.5)] sm:p-8">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1.5 bg-teal"
      />
      <form
        className="space-y-5"
        onSubmit={handleSubmit}
        onFocus={trackFormStart}
        onClick={trackFormStart}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tutor-first" className={labelCls}>
              Име *
            </label>
            <input
              id="tutor-first"
              name="firstName"
              type="text"
              required
              autoComplete="given-name"
              maxLength={80}
              value={form.firstName}
              onChange={(e) => set("firstName", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="tutor-last" className={labelCls}>
              Презиме *
            </label>
            <input
              id="tutor-last"
              name="lastName"
              type="text"
              required
              autoComplete="family-name"
              maxLength={80}
              value={form.lastName}
              onChange={(e) => set("lastName", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tutor-email" className={labelCls}>
              Е-пошта *
            </label>
            <input
              id="tutor-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={120}
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="ime@email.com"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="tutor-phone" className={labelCls}>
              Телефон *
            </label>
            <input
              id="tutor-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              maxLength={40}
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="07x xxx xxx"
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label htmlFor="tutor-subjects" className={labelCls}>
            Предмети што сакаш да ги предаваш *
          </label>
          <textarea
            id="tutor-subjects"
            name="subjects"
            required
            rows={2}
            maxLength={400}
            value={form.subjects}
            onChange={(e) => set("subjects", e.target.value)}
            placeholder="На пр. Структурно програмирање, ООП, Калкулус, или курсеви за деца (Junior)"
            className={`${inputCls} resize-none`}
          />
        </div>
        <div>
          <label htmlFor="tutor-faculty" className={labelCls}>
            Факултет / студии или позиција *
          </label>
          <input
            id="tutor-faculty"
            name="faculty"
            type="text"
            required
            maxLength={200}
            value={form.faculty}
            onChange={(e) => set("faculty", e.target.value)}
            placeholder="На пр. ФИНКИ (4-та год.), магистерски студии, Софтверски инженер..."
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="tutor-note" className={labelCls}>
            Кратко за тебе, искуство или LinkedIn{" "}
            <span className="font-semibold text-muted">(опционално)</span>
          </label>
          <textarea
            id="tutor-note"
            name="note"
            rows={2}
            maxLength={600}
            value={form.note}
            onChange={(e) => set("note", e.target.value)}
            placeholder="На пр. демонстрант на факултет, претходно искуство со држење часови, линк до LinkedIn/GitHub..."
            className={`${inputCls} resize-none`}
          />
        </div>

        {/* honeypot: hidden from people and assistive tech, bots fill it */}
        <div
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="tutor-website">Website</label>
          <input
            id="tutor-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </div>

        <label className="flex items-start gap-3 text-[15px] leading-snug text-body">
          <input
            type="checkbox"
            required
            checked={form.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-teal"
          />
          <span>
            Се согласувам Кодрум да ги користи овие податоци за да ме
            контактира во врска со пријавата.{" "}
            <Link
              href="/privatnost"
              className="font-bold text-teal-dk underline underline-offset-2"
            >
              Политика за приватност
            </Link>
          </span>
        </label>

        {status && (
          <div
            role={status.type === "error" ? "alert" : "status"}
            className={`rounded-2xl border-2 px-4 py-3 text-[16px] font-semibold text-ink ${
              status.type === "success"
                ? "border-teal/30 bg-teal-lt"
                : "border-yellow bg-yellow-lt"
            }`}
          >
            {status.message}
          </div>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-teal px-6 py-4 text-[16px] font-black tracking-wide text-white shadow-[0_4px_0_var(--color-teal-dk)] outline-none transition hover:translate-y-0.5 hover:shadow-[0_2px_0_var(--color-teal-dk)] focus-visible:ring-4 focus-visible:ring-teal-dk focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Се испраќа..." : "Испрати пријава"}
        </button>
      </form>
    </div>
  );
}
