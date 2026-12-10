import { NextResponse } from "next/server";

// Each signup is emailed to Leon via FormSubmit (no account/API key needed;
// the first submission sends a one-time activation email to confirm).
// Override the destination with SUBSCRIBE_NOTIFY_EMAIL.
const NOTIFY_EMAIL = process.env.SUBSCRIBE_NOTIFY_EMAIL ?? "vietnow1591@gmail.com";

export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({}));
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  const normalized = email.trim().toLowerCase();
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${NOTIFY_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Referer: "https://palvia.xyz/" },
      body: JSON.stringify({
        email: normalized,
        _subject: `New PALVIA subscriber: ${normalized}`,
        message: `New subscriber from palvia.xyz\n\nEmail: ${normalized}\nTime: ${new Date().toISOString()}`,
        _template: "table",
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === "false") throw new Error(`FormSubmit ${res.status}`);
  } catch {
    return NextResponse.json({ error: "Subscribe failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
