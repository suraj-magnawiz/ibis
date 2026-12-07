import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  jobTitle?: string;
  subject?: string;
  company?: string;
  message?: string;
  website?: string;
  source?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept spam traps without forwarding
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name) {
      return NextResponse.json({ error: "Name cannot be blank." }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!message) {
      return NextResponse.json({ error: "Message cannot be blank." }, { status: 400 });
    }

    // Production mail hook: if RESEND_API_KEY is configured in environment variables, forward email automatically
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "sales@ibis-usa.com";
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "IBIS Website <noreply@ibis-usa.com>",
          to: [toEmail],
          reply_to: email,
          subject: body.subject ? `[IBIS Quote] ${body.subject}` : `[IBIS Website Enquiry] from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            body.phone ? `Phone: ${body.phone}` : null,
            body.company ? `Company: ${body.company}` : null,
            body.jobTitle ? `Job Title: ${body.jobTitle}` : null,
            `Source: ${body.source || "website"}`,
            "",
            message,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
    }

    return NextResponse.json({
      ok: true,
      message: "Enquiry received successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
