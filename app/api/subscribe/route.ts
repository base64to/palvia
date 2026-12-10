import { NextResponse } from "next/server";

// Stores subscribers via SUBSCRIBE_WEBHOOK_URL if set (e.g. Buttondown,
// ConvertKit, Resend audience webhook). Without it, logs and accepts so the
// form works in dev — set the env var before launch.
export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({}));
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  const webhook = process.env.SUBSCRIBE_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "palvia.xyz" }),
    });
    if (!res.ok) return NextResponse.json({ error: "Subscribe failed" }, { status: 502 });
  } else {
    console.log("New PALVIA subscriber (no webhook configured):", email);
  }
  return NextResponse.json({ ok: true });
}
