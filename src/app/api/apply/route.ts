import { NextResponse } from "next/server";

const WEBHOOK = process.env.GOOGLE_SHEET_WEBHOOK_URL;

export async function POST(request: Request) {
  if (!WEBHOOK) {
    return NextResponse.json({ error: "Server not configured" }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });

  const { name, email, goal, story, botField } = body;

  if (botField) return NextResponse.json({ ok: true });

  if (!name || !email || !goal || !story) {
    return NextResponse.json({ error: "All fields required" }, { status: 400 });
  }

  // Optional: naive email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  try {
    const res = await fetch(WEBHOOK, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        goal,
        story,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Webhook error", res.status, text);
      return NextResponse.json({ error: "Upstream error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Request failed" }, { status: 500 });
  }
}
