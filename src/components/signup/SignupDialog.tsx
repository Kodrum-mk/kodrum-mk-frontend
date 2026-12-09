"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { FormEvent, ReactNode } from "react";
import type {
  LearningMode,
  PrepSession,
  ReferralSource,
  SignupFormState,
} from "@/types";
import { cn } from "@/utils/cn";
import {
  formatAttendanceSchedule,
  formatMkd,
  formatPaymentDeadline,
} from "@/utils/prepDates";

const ONLINE_COURSE_PRICE = 5500;
const PRIVATE_LESSON_PRICE = 1500;
const PREP_HOURS_PER_DAY = 3;

const referralSourceOptions: { value: ReferralSource; label: string }[] = [
  { value: "social", label: "Содржина на социјални мрежи" },
  { value: "friend", label: "Пријател" },
  { value: "group", label: "Порака во група" },
  { value: "returning", label: "Повторно се пријавувам" },
  { value: "other", label: "Друго" },
];

const attendanceOptions: {
  value: SignupFormState["attendancePreference"];
  label: string;
}[] = [
  { value: "physical", label: "Физичко присуство" },
  { value: "online", label: "Онлајн" },
];

const emptyForm: SignupFormState = {
  ime: "",
  prezime: "",
  email: "",
  telefon: "",
  discordUsername: "",
  attendancePreference: "physical",
  referralSource: "",
  referralSourceOther: "",
  referredBy: "",
  learningMode: "",
};

type StepId =
  | "subject"
  | "contact"
  | "attendance"
  | "discord"
  | "referral"
  | "mode";

const STEP_TEXT: Record<StepId, { title: string; intro?: string }> = {
  subject: {
    title: "Избери предмет",
    intro: "Одбери го предметот за кој сакаш да се пријавиш.",
  },
  contact: { title: "Твои податоци" },
  attendance: {
    title: "Начин на присуство",
    intro: "Како сакаш да ги следиш часовите?",
  },
  discord: {
    title: "Discord корисничко име",
    intro: "Потребно е за онлајн следење на часовите.",
  },
  referral: { title: "Како слушна за нас?" },
  mode: { title: "Начин на учење", intro: "Избери како сакаш да учиш." },
};

type ModeOption = {
  value: LearningMode;
  title: string;
  price?: string;
  /** What goes into the application's `coursePrice` (a Strapi string column). */
  coursePrice: string;
};

function learningModes(session: PrepSession): ModeOption[] {
  const days = session.days
    ? `${session.days} ${session.days === 1 ? "ден" : "дена"} `
    : "";
  return [
    {
      value: "prep",
      title: `Припрема, во мали групи, ${days}по ${PREP_HOURS_PER_DAY} часа дневно`,
      price: session.price != null ? formatMkd(session.price) : undefined,
      coursePrice:
        session.price != null ? String(session.price) : "Цената не е достапна",
    },
    ...(session.hasOnlineCourse
      ? [
          {
            value: "course" as const,
            title: "Онлајн Курс за Предметот",
            price: formatMkd(ONLINE_COURSE_PRICE),
            coursePrice: String(ONLINE_COURSE_PRICE),
          },
        ]
      : []),
    {
      value: "private",
      title: "Приватни Часови",
      price: `${formatMkd(PRIVATE_LESSON_PRICE)}/час`,
      coursePrice: `${PRIVATE_LESSON_PRICE}/час`,
    },
  ];
}

// The API stores the referral source as free text: the picked option's label, or what was typed for "other".
function referralSourceLabel(form: SignupFormState) {
  if (form.referralSource === "other") return form.referralSourceOther.trim();
  return (
    referralSourceOptions.find((o) => o.value === form.referralSource)
      ?.label ?? ""
  );
}

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const labelCls = "mb-1.5 block text-[15px] font-bold text-ink";
const inputCls =
  "w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-[16px] text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/20";
const hintCls = "mt-2 text-[14px] text-muted";

/** One radio option as a card: text on the left, a round check on the right. */
function ChoiceCard({
  name,
  checked,
  onSelect,
  title,
  sub,
}: {
  name: string;
  checked: boolean;
  onSelect: () => void;
  title: string;
  sub?: string;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 px-5 py-4 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal/25",
        checked
          ? "border-teal bg-teal-lt/60"
          : "border-line bg-white hover:border-teal/50",
      )}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="min-w-0">
        <span className="block text-[16px] font-extrabold leading-snug text-ink">
          {title}
        </span>
        {sub && (
          <span className="mt-1 block text-[15px] font-semibold text-muted">
            {sub}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className={cn(
          "grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition",
          checked ? "border-teal bg-teal text-white" : "border-line bg-white",
        )}
      >
        {checked && (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
            <path
              d="m5 12.5 4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </label>
  );
}

function ChoiceGroup({
  legend,
  children,
}: {
  legend: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">{legend}</legend>
      {children}
    </fieldset>
  );
}

type SignupDialogProps = {
  /** The subject being applied for (the /pripremi cards). Without it, the first step picks one from `sessions`. */
  session?: PrepSession;
  /** Subjects offered by the picker step. */
  sessions?: PrepSession[];
  onClose: () => void;
};

/**
 * The application form as a modal, one question per step with Назад / Продолжи. The Discord step is asked only
 * for online attendance, and the last step is the learning mode with its price. Mount it to open it.
 */
export function SignupDialog({
  session: preset,
  sessions = [],
  onClose,
}: SignupDialogProps) {
  const uid = useId();
  const [form, setForm] = useState<SignupFormState>(emptyForm);
  const [subjectId, setSubjectId] = useState(preset?.id ?? "");
  const [step, setStep] = useState<StepId>(preset ? "contact" : "subject");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const session = preset ?? sessions.find((s) => s.id === subjectId);

  const steps = useMemo<StepId[]>(
    () => [
      ...(preset ? [] : (["subject"] as const)),
      "contact",
      "attendance",
      ...(form.attendancePreference === "online" ? (["discord"] as const) : []),
      "referral",
      "mode",
    ],
    [preset, form.attendancePreference],
  );
  const index = steps.indexOf(step);
  const isLast = index === steps.length - 1;

  // the picker lists subjects grouped by faculty, in the order they come
  const groups = useMemo(() => {
    const byFaculty = new Map<string, PrepSession[]>();
    for (const s of sessions) {
      byFaculty.set(s.faculty, [...(byFaculty.get(s.faculty) ?? []), s]);
    }
    return Array.from(byFaculty);
  }, [sessions]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, submitting]);

  // focus the new step's heading so keyboard and screen-reader users land on it
  useEffect(() => {
    headingRef.current?.focus();
  }, [step, done]);

  function update<K extends keyof SignupFormState>(
    key: K,
    value: SignupFormState[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setError(null);
  }

  function validate(id: StepId): string | null {
    switch (id) {
      case "subject":
        return session ? null : "Избери предмет.";
      case "contact":
        if (!form.ime.trim() || !form.prezime.trim())
          return "Внесете име и презиме.";
        if (!isValidEmail(form.email.trim())) return "Внесете валиден email.";
        if (!form.telefon.trim()) return "Внесете телефон.";
        return null;
      case "discord":
        return form.discordUsername.trim()
          ? null
          : "Discord корисничко име е задолжително.";
      case "referral":
        if (!form.referralSource) return "Изберете како слушнавте за нас.";
        if (
          form.referralSource === "other" &&
          !form.referralSourceOther.trim()
        )
          return "Напишете како слушнавте за нас.";
        return null;
      case "mode":
        return session &&
          learningModes(session).some((m) => m.value === form.learningMode)
          ? null
          : "Изберете начин на учење.";
      default:
        return null;
    }
  }

  function back() {
    setError(null);
    if (index > 0) setStep(steps[index - 1]);
    else onClose();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = validate(step);
    if (problem) {
      setError(problem);
      return;
    }
    if (!isLast) {
      setStep(steps[index + 1]);
      return;
    }
    if (!session) return;

    const mode = learningModes(session).find(
      (m) => m.value === form.learningMode,
    )!;
    const online = form.attendancePreference === "online";

    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ime: form.ime.trim(),
          prezime: form.prezime.trim(),
          email: form.email.trim(),
          telefon: form.telefon.trim(),
          discordUsername: online ? form.discordUsername.trim() : "",
          prepSessionId: session.prepSessionId,
          subjectId: session.subjectId ?? session.id,
          subjectName: session.title,
          prepSessionTitle: session.title,
          faculty: session.faculty,
          attendancePreference: form.attendancePreference,
          attendanceText: `${online ? "онлајн" : "физичко присуство"}, ${formatAttendanceSchedule(session)}`,
          learningMode: form.learningMode || "prep",
          coursePrice: mode.coursePrice,
          referralSource: referralSourceLabel(form),
          referredBy:
            form.referralSource === "friend" ? form.referredBy.trim() : "",
          // Strapi has no column for the learning mode, so it leads the application's message
          poraka: [
            `Начин на учење: ${mode.title}${mode.price ? ` (${mode.price})` : ""}`,
            `Предмет: ${session.title}`,
            `Факултет: ${session.faculty}`,
          ].join("\n"),
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) {
        throw new Error(payload.error || "Неуспешно зачувување.");
      }
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Неуспешно зачувување.");
    } finally {
      setSubmitting(false);
    }
  }

  function renderStep() {
    switch (step) {
      case "subject":
        return (
          <div>
            <label htmlFor={`${uid}-subject`} className={labelCls}>
              Предмет *
            </label>
            <div className="relative">
              <select
                id={`${uid}-subject`}
                value={subjectId}
                onChange={(event) => {
                  setSubjectId(event.target.value);
                  setError(null);
                }}
                className={cn(inputCls, "appearance-none pr-12")}
              >
                <option value="" disabled>
                  Избери предмет…
                </option>
                {groups.map(([faculty, list]) => (
                  <optgroup key={faculty} label={faculty}>
                    {list.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                fill="none"
                aria-hidden
              >
                <path
                  d="m6 9 6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            {session && (
              <p className={hintCls}>
                {session.faculty} · Почнува:{" "}
                {session.datesLabel || session.startDate}
              </p>
            )}
            {sessions.length === 0 && (
              <p className={hintCls}>
                Моментално нема активни предмети.{" "}
                <Link
                  href="/kontakt"
                  className="font-bold text-teal-dk underline underline-offset-2"
                >
                  Пиши ни
                </Link>{" "}
                и ќе те известиме.
              </p>
            )}
          </div>
        );

      case "contact":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-ime`} className={labelCls}>
                  Име *
                </label>
                <input
                  id={`${uid}-ime`}
                  autoComplete="given-name"
                  value={form.ime}
                  onChange={(e) => update("ime", e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor={`${uid}-prezime`} className={labelCls}>
                  Презиме *
                </label>
                <input
                  id={`${uid}-prezime`}
                  autoComplete="family-name"
                  value={form.prezime}
                  onChange={(e) => update("prezime", e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label htmlFor={`${uid}-email`} className={labelCls}>
                Email *
              </label>
              <input
                id={`${uid}-email`}
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputCls}
              />
              <p className={hintCls}>
                Ќе добиете email со информации за уплата или следни чекори.
              </p>
            </div>
            <div>
              <label htmlFor={`${uid}-telefon`} className={labelCls}>
                Телефон *
              </label>
              <input
                id={`${uid}-telefon`}
                type="tel"
                autoComplete="tel"
                value={form.telefon}
                onChange={(e) => update("telefon", e.target.value)}
                className={inputCls}
              />
              <p className={hintCls}>
                Ќе бидете додадени во Viber група по уплатата.
              </p>
            </div>
          </div>
        );

      case "attendance":
        return (
          <ChoiceGroup legend={STEP_TEXT.attendance.title}>
            {attendanceOptions.map((option) => (
              <ChoiceCard
                key={option.value}
                name={`${uid}-attendance`}
                checked={form.attendancePreference === option.value}
                onSelect={() => update("attendancePreference", option.value)}
                title={option.label}
              />
            ))}
          </ChoiceGroup>
        );

      case "discord":
        return (
          <div>
            <label htmlFor={`${uid}-discord`} className={labelCls}>
              Discord корисничко име *
            </label>
            <input
              id={`${uid}-discord`}
              value={form.discordUsername}
              onChange={(e) => update("discordUsername", e.target.value)}
              className={inputCls}
            />
          </div>
        );

      case "referral":
        return (
          <div>
            <ChoiceGroup legend={STEP_TEXT.referral.title}>
              {referralSourceOptions.map((option) => (
                <ChoiceCard
                  key={option.value}
                  name={`${uid}-referral`}
                  checked={form.referralSource === option.value}
                  onSelect={() => update("referralSource", option.value)}
                  title={option.label}
                />
              ))}
            </ChoiceGroup>
            {form.referralSource === "friend" && (
              <div className="mt-4 rounded-2xl border-2 border-yellow bg-yellow-lt/70 p-4">
                <div
                  id={`${uid}-referred-by-hint`}
                  className="mb-3 flex items-start gap-2.5 text-[15px] font-bold leading-snug text-ink"
                >
                  <span
                    aria-hidden
                    className="mt-0.5 inline-flex shrink-0 items-center rounded-full bg-yellow px-2 py-0.5 text-[12px] font-black text-ink"
                  >
                    -10%
                  </span>
                  <span>
                    Ако и пријателот присуствува,{" "}
                    <strong className="underline decoration-teal decoration-2 underline-offset-2">
                      двајцата добивате 10% попуст
                    </strong>
                    !{" "}
                    <span className="font-semibold text-body">
                      (Можеш да го оставиш празно.)
                    </span>
                  </span>
                </div>
                <label htmlFor={`${uid}-referred-by`} className={labelCls}>
                  Име и презиме на пријателот{" "}
                  <span className="font-semibold text-muted">
                    (не е задолжително)
                  </span>
                </label>
                <input
                  id={`${uid}-referred-by`}
                  aria-describedby={`${uid}-referred-by-hint`}
                  placeholder="пр. Марко Петровски"
                  value={form.referredBy}
                  onChange={(e) => update("referredBy", e.target.value)}
                  className={inputCls}
                />
              </div>
            )}
            {form.referralSource === "other" && (
              <input
                aria-label="Напиши како слушна за нас"
                placeholder="Напиши како слушна за нас"
                value={form.referralSourceOther}
                onChange={(e) => update("referralSourceOther", e.target.value)}
                className={cn(inputCls, "mt-3")}
              />
            )}
          </div>
        );

      case "mode": {
        if (!session) return null;
        const deadline =
          form.learningMode === "prep" ? formatPaymentDeadline(session) : null;
        return (
          <div>
            <ChoiceGroup legend={STEP_TEXT.mode.title}>
              {learningModes(session).map((option) => (
                <ChoiceCard
                  key={option.value}
                  name={`${uid}-mode`}
                  checked={form.learningMode === option.value}
                  onSelect={() => update("learningMode", option.value)}
                  title={option.title}
                  sub={option.price}
                />
              ))}
            </ChoiceGroup>
            <p className={cn(hintCls, "text-center")}>
              Не мора да платиш сега.
              {deadline && ` Уплатата треба да се изврши до ${deadline}.`}
            </p>
          </div>
        );
      }
    }
  }

  const text = STEP_TEXT[step];

  // Portalled to <body>: an ancestor with a transform (the hero's Reveal animation) would otherwise trap this
  // fixed overlay inside that ancestor's box instead of covering the page.
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${uid}-title`}
    >
      <div className="max-h-full w-full max-w-xl overflow-y-auto rounded-3xl border border-line bg-white p-6 shadow-[0_40px_90px_-30px_rgba(30,66,74,.6)] sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-1 text-[14px] font-black uppercase tracking-[.14em] text-teal">
              {session?.faculty ?? "Пријава"}
            </p>
            <h2
              id={`${uid}-title`}
              className="text-[22px] font-extrabold leading-snug text-ink sm:text-[24px]"
            >
              {session?.title ?? "Пријави се на предмет"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="shrink-0 rounded-full border-2 border-line px-4 py-2 text-[14px] font-extrabold text-ink transition hover:border-teal hover:bg-paper-2 disabled:opacity-60"
          >
            Затвори
          </button>
        </div>

        {done ? (
          <div className="step-in py-4 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-lt text-teal-dk">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="mt-4 text-[24px] font-extrabold text-ink outline-none"
            >
              Успешно се пријавивте!
            </h3>
            <p className="mt-2 text-[16px] text-body">
              Ве молиме проверете го вашиот email за наредни инструкции.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-teal px-8 py-3.5 text-[16px] font-black tracking-wide text-white shadow-[0_4px_0_var(--color-teal-dk)] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_var(--color-teal-dk)]"
            >
              Затвори
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit}>
            <div className="mb-5">
              <p className="mb-2 text-[13px] font-bold text-muted">
                Чекор {index + 1} од {steps.length}
              </p>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-paper-3"
                aria-hidden
              >
                <div
                  className="h-full rounded-full bg-teal transition-[width] duration-300"
                  style={{ width: `${((index + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>

            <div key={step} className="step-in">
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="text-[clamp(1.5rem,4vw,1.85rem)] font-extrabold leading-tight tracking-[-.02em] text-ink outline-none"
              >
                {text.title}
              </h3>
              {text.intro && (
                <p className="mt-1.5 text-[16px] text-muted">{text.intro}</p>
              )}
              <div className="mt-5">{renderStep()}</div>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-2xl border-2 border-yellow bg-yellow-lt px-4 py-3 text-[15px] font-semibold text-ink"
              >
                {error}
              </div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={back}
                disabled={submitting}
                className="rounded-xl border-2 border-line bg-white px-4 py-3.5 text-[16px] font-extrabold text-ink transition hover:border-teal hover:text-teal-dk disabled:opacity-60"
              >
                {index === 0 ? "Откажи" : "Назад"}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-teal px-4 py-3.5 text-[16px] font-black tracking-wide text-white shadow-[0_4px_0_var(--color-teal-dk)] outline-none transition hover:translate-y-0.5 hover:shadow-[0_2px_0_var(--color-teal-dk)] focus-visible:ring-4 focus-visible:ring-teal-dk focus-visible:ring-offset-2 disabled:opacity-70"
              >
                {isLast
                  ? submitting
                    ? "Се испраќа..."
                    : "Испрати пријава"
                  : "Продолжи"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
