import { NextResponse } from "next/server";
import { getString, notify, notifyConfigured } from "@/lib/notify";
import { rateLimit } from "@/utils/rateLimit";

type TutorPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  subjects?: string;
  faculty?: string;
  note?: string;
  consent?: boolean;
  website?: string; // honeypot: real visitors never see or fill it
};

const MAX = { name: 80, email: 120, phone: 40, subjects: 400, faculty: 200, note: 600 };

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Премногу барања. Обидете се повторно подоцна." },
      { status: 429 },
    );
  }

  try {
    const body = (await request.json()) as TutorPayload;

    // Bots fill every field: pretend it worked, send nothing.
    if (getString(body.website)) return NextResponse.json({ ok: true });

    const firstName = getString(body.firstName);
    const lastName = getString(body.lastName);
    const email = getString(body.email);
    const phone = getString(body.phone);
    const subjects = getString(body.subjects);
    const faculty = getString(body.faculty);
    const note = getString(body.note);

    if (!firstName || !lastName || !email || !phone || !subjects || !faculty || body.consent !== true) {
      return NextResponse.json({ error: "Недостасуваат задолжителни полиња." }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Внесете валиден email." }, { status: 400 });
    }
    if (
      firstName.length > MAX.name ||
      lastName.length > MAX.name ||
      email.length > MAX.email ||
      phone.length > MAX.phone ||
      subjects.length > MAX.subjects ||
      faculty.length > MAX.faculty ||
      note.length > MAX.note
    ) {
      return NextResponse.json({ error: "Некое поле е предолго." }, { status: 400 });
    }

    if (!notifyConfigured()) {
      return NextResponse.json(
        { error: "Пријавата моментално не може да се испрати. Обидете се подоцна." },
        { status: 500 },
      );
    }

    const text = [
      "Нова пријава за тутор (New tutor application)",
      `Име: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Телефон: ${phone}`,
      `Предмети: ${subjects}`,
      `Факултет/студии: ${faculty}`,
      ...(note ? [`Кратко за себе / LinkedIn: ${note}`] : []),
    ].join("\n");

    if (!(await notify(text))) {
      return NextResponse.json({ error: "Неуспешно испраќање. Обидете се подоцна." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Се случи грешка при испраќање." }, { status: 500 });
  }
}
