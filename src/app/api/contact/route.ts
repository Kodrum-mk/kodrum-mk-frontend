import { NextResponse } from "next/server";
import { getString, notify, notifyConfigured } from "@/lib/notify";
import { rateLimit } from "@/utils/rateLimit";

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  consent?: boolean;
  website?: string; // honeypot: real visitors never see or fill it
};

const MAX = { name: 80, email: 120, phone: 40, subject: 150, message: 2000 };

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
    const body = (await request.json()) as ContactPayload;

    // Bots fill every field: pretend it worked, send nothing.
    if (getString(body.website)) return NextResponse.json({ ok: true });

    const firstName = getString(body.firstName);
    const lastName = getString(body.lastName);
    const email = getString(body.email);
    const phone = getString(body.phone);
    const subject = getString(body.subject);
    const message = getString(body.message);

    if (!firstName || !lastName || !email || !message || body.consent !== true) {
      return NextResponse.json({ error: "Недостасуваат задолжителни полиња." }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Внесете валидна е-пошта." }, { status: 400 });
    }
    if (
      firstName.length > MAX.name ||
      lastName.length > MAX.name ||
      email.length > MAX.email ||
      phone.length > MAX.phone ||
      subject.length > MAX.subject ||
      message.length > MAX.message
    ) {
      return NextResponse.json({ error: "Некое поле е предолго." }, { status: 400 });
    }

    if (!notifyConfigured()) {
      return NextResponse.json(
        { error: "Пораката моментално не може да се испрати. Јавете ни се или пишете ни на Viber." },
        { status: 500 },
      );
    }

    const text = [
      "Нова порака од контакт форма (New Contact Form Message)",
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      `Subject: ${subject || "-"}`,
      `Message: ${message}`,
    ].join("\n");

    if (!(await notify(text))) {
      return NextResponse.json({ error: "Неуспешно испраќање. Обидете се подоцна." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Се случи грешка при испраќање." }, { status: 500 });
  }
}
