import { NextResponse } from "next/server";
import { getString, notify, notifyConfigured } from "@/lib/notify";
import { rateLimit } from "@/utils/rateLimit";

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
};

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  try {
    if (!notifyConfigured()) {
      return NextResponse.json(
        { error: "Notifications are not configured." },
        { status: 500 },
      );
    }

    const body = (await request.json()) as ContactPayload;

    const firstName = getString(body.firstName);
    const lastName = getString(body.lastName);
    const email = getString(body.email);
    const subject = getString(body.subject);
    const message = getString(body.message);

    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 },
      );
    }

    const text = [
      "Нова порака од контакт форма (New Contact Form Message)",
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Subject: ${subject || "-"}`,
      `Message: ${message}`,
    ].join("\n");

    if (!(await notify(text))) {
      return NextResponse.json({ error: "Failed to send." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "An error occurred while sending." },
      { status: 500 },
    );
  }
}
