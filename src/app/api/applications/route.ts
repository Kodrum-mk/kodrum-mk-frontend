import { NextResponse } from "next/server";
import { rateLimit } from "@/utils/rateLimit";

const STRAPI_BASE_URL = `${process.env.STRAPI_URL ?? process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337"}/api`;

// Applications go to KSIS (Kodrum Student Information System). Strapi is only the fallback when KSIS is down;
// KSIS copies those from Strapi on its next sync.
const KSIS_SUBMIT_URL = `${(process.env.KSIS_URL ?? "https://ksis.kodrum.dev").replace(/\/+$/, "")}/api/exam-preparations/applications/submit`;
// KSIS mails the applicant before answering, so give it time: a timeout here would also save the sign-up in Strapi.
const KSIS_TIMEOUT_MS = 20_000;

export const maxDuration = 30;

type SubmitOutcome = { ok: true } | { ok: false; status: number; error: string };

/** KSIS answered: saved, or rejected the data (400/422). Null when KSIS could not take it, so Strapi should. */
async function submitToKsis(body: string): Promise<SubmitOutcome | null> {
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.KSIS_INTAKE_KEY) headers["X-Intake-Key"] = process.env.KSIS_INTAKE_KEY;

    const response = await fetch(KSIS_SUBMIT_URL, {
      method: "POST",
      headers,
      body,
      signal: AbortSignal.timeout(KSIS_TIMEOUT_MS),
      cache: "no-store",
    });
    if (response.ok) return { ok: true };

    if (response.status === 400 || response.status === 422) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      return { ok: false, status: 400, error: payload?.error || "Недостасуваат задолжителни полиња." };
    }

    console.error(`KSIS submit failed with ${response.status}; falling back to Strapi`);
    return null;
  } catch (error) {
    console.error("KSIS submit failed; falling back to Strapi", error);
    return null;
  }
}

async function submitToStrapi(body: string): Promise<SubmitOutcome> {
  const response = await fetch(`${STRAPI_BASE_URL}/applications/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    cache: "no-store",
  });
  return response.ok ? { ok: true } : { ok: false, status: 502, error: "Неуспешно зачувување на пријавата." };
}

type ApplicationPayload = {
  ime?: string;
  prezime?: string;
  email?: string;
  telefon?: string;
  discordUsername?: string;
  subjectId?: string;
  subjectName?: string;
  prepSessionId?: string;
  prepSessionTitle?: string;
  faculty?: string;
  attendanceText?: string;
  attendancePreference?: string;
  learningMode?: string;
  coursePrice?: string;
  referralSource?: string;
  referredBy?: string;
  poraka?: string;
};

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Премногу барања. Обидете се повторно подоцна." }, { status: 429 });
  }

  try {
    const body = (await request.json()) as ApplicationPayload;
    const ime = getString(body.ime);
    const prezime = getString(body.prezime);
    const email = getString(body.email);
    const telefon = getString(body.telefon);
    const discordUsername = getString(body.discordUsername);
    const subjectId = getString(body.subjectId);
    const subjectName = getString(body.subjectName);
    const prepSessionId = getString(body.prepSessionId);
    const prepSessionTitle = getString(body.prepSessionTitle);
    const faculty = getString(body.faculty);
    const attendanceText = getString(body.attendanceText);
    const attendancePreference = getString(body.attendancePreference);
    const learningMode = getString(body.learningMode);
    const coursePrice = getString(body.coursePrice);
    const referralSource = getString(body.referralSource);
    const referredBy = getString(body.referredBy);
    const poraka = getString(body.poraka);

    if (
      !ime ||
      !prezime ||
      !email ||
      !telefon ||
      !referralSource ||
      (!subjectId && !subjectName)
    ) {
      return NextResponse.json(
        { error: "Недостасуваат задолжителни полиња." },
        { status: 400 },
      );
    }

    if (attendancePreference === "online" && !discordUsername) {
      return NextResponse.json(
        { error: "Discord корисничко име е задолжително за онлајн припреми." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Внесете валиден email." },
        { status: 400 },
      );
    }

    // Local runs point at the production KSIS and Strapi; never create real applications from them. Vercel sets VERCEL=1.
    if (!process.env.VERCEL) {
      console.info("[applications] dry run, not sent to KSIS or Strapi:", { subjectName, prepSessionTitle });
      return NextResponse.json({ ok: true, dryRun: true });
    }

    const payload = JSON.stringify({
      data: {
        firstName: ime,
        lastName: prezime,
        email,
        phone: telefon,
        discordUsername,
        message: poraka,
        subjectId,
        subjectName,
        prepSessionId,
        prepSessionTitle,
        faculty,
        attendanceText,
        attendancePreference,
        learningMode,
        coursePrice,
        referralSource,
        referredBy,
      },
    });

    const outcome = (await submitToKsis(payload)) ?? (await submitToStrapi(payload));
    if (!outcome.ok) {
      return NextResponse.json({ error: outcome.error }, { status: outcome.status });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Се случи грешка при зачувување." },
      { status: 500 },
    );
  }
}
