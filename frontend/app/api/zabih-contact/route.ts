import { NextResponse } from "next/server";

/**
 * Contact form of Zabih's portfolio (ravan.studio/zabih-bakhtiari), which is a static site and has no server of its own.
 * Sends the enquiry by email through Resend. Environment variables (set in Hostinger):
 *   RESEND_API_KEY            required
 *   ZABIH_CONTACT_TO_EMAIL    required, where enquiries are delivered
 *   ZABIH_CONTACT_FROM_EMAIL  optional, a sender on a domain verified in Resend (default: Resend's test sender)
 */
const SERVICES = ["Web design", "Web development", "SEO", "Google Ads", "Marketing"];
const STAGES = ["Starting from scratch", "My site needs a rebuild", "My site works, I need more customers"];
const BUDGETS = ["Under $1k", "$1k to $5k", "$5k to $10k", "$10k+", "Not sure yet"];
const TIMELINES = ["As soon as possible", "Within a month", "In the next few months", "Just exploring"];

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail("Invalid request");
  }

  // Honeypot: bots fill the hidden field; pretend it worked.
  if (str(b.company, 50)) return NextResponse.json({ ok: true });

  const services = Array.isArray(b.services) ? b.services.filter((s): s is string => typeof s === "string" && SERVICES.includes(s)) : [];
  const stage = str(b.stage, 100);
  const budget = str(b.budget, 50);
  const timeline = str(b.timeline, 50);
  const name = str(b.name, 120);
  const email = str(b.email, 200);
  const website = str(b.website, 200);
  const message = str(b.message, 4000);

  if (!services.length) return fail("Pick at least one");
  if (!STAGES.includes(stage)) return fail("Pick the one closest to you");
  if (!BUDGETS.includes(budget)) return fail("Pick a budget, or Not sure yet");
  if (!TIMELINES.includes(timeline)) return fail("Pick a timeline");
  if (name.length < 2) return fail("Please enter your name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email");
  if (message.length < 10) return fail("A sentence or two is enough (at least 10 characters)");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ZABIH_CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[api/zabih-contact] RESEND_API_KEY or ZABIH_CONTACT_TO_EMAIL is not set");
    return fail("The contact form is not set up yet. Please email me directly.", 503);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ZABIH_CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to,
        reply_to: email,
        subject: `New project: ${services.join(", ")} for ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Website: ${website || "None"}`,
          `Wants: ${services.join(", ")}`,
          `Where they are: ${stage}`,
          `Budget: ${budget}`,
          `Timeline: ${timeline}`,
          "",
          message,
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("[api/zabih-contact] Resend error:", res.status, await res.text().catch(() => ""));
      return fail("Something went wrong sending your message. Please try again.", 502);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/zabih-contact] send failed:", err);
    return fail("Something went wrong sending your message. Please try again.", 502);
  }
}
