import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

const contactSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email(),
  phone: z.string().max(50).optional().or(z.literal("")),
  message: z.string().min(1).max(5000),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot — must stay empty
});

// Very small in-memory rate limiter. Fine for a single Node process (this
// Hostinger deployment); swap for a shared store (Redis, DB) if you ever
// run multiple instances.
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  return timestamps.length > MAX_REQUESTS_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  const json = await req.json().catch(() => null);
  if (!json) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  // Honeypot: if this hidden field was filled in, silently pretend success
  // so bots don't learn it's a trap, but skip actually creating the lead.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, phone, message } = parsed.data;

  const lead = await prisma.lead.create({
    data: { name, email, phone: phone || null, message, source: "contact_form" },
  });

  // Best-effort email notification — a failure here should not fail the
  // request, since the lead is already safely stored in the CRM.
  try {
    if (process.env.SMTP_HOST && process.env.LEAD_NOTIFICATION_EMAIL) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.LEAD_NOTIFICATION_EMAIL,
        subject: `New lead: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}`,
      });
    }
  } catch (err) {
    console.error("Lead notification email failed:", err);
  }

  return NextResponse.json({ ok: true, id: lead.id });
}
