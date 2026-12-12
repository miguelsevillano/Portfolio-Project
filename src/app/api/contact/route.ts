import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(100).trim(),
  email: z.string().email().max(254).trim(),
  subject: z.string().min(3).max(200).trim(),
  message: z.string().min(10).max(5000).trim(),
});

/** Strip HTML tags to prevent XSS in email content */
function sanitize(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

/** Simple in-memory rate limiting */
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW = 60_000; // 1 minute

function isRateLimited(ip: string): boolean {
  const lastRequest = rateLimitMap.get(ip);
  const now = Date.now();

  if (lastRequest && now - lastRequest < RATE_LIMIT_WINDOW) {
    return true;
  }

  rateLimitMap.set(ip, now);

  // Cleanup old entries every 100 requests
  if (rateLimitMap.size > 100) {
    const cutoff = now - RATE_LIMIT_WINDOW;
    for (const [key, timestamp] of rateLimitMap.entries()) {
      if (timestamp < cutoff) rateLimitMap.delete(key);
    }
  }

  return false;
}

export async function POST(request: Request) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const sanitizedName = sanitize(name);
    const sanitizedSubject = sanitize(subject);
    const sanitizedMessage = sanitize(message);

    // Check for Resend API key
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      // In development without API key, log and return success
      console.warn("📧 Contact form submission (no Resend API key):", {
        name: sanitizedName,
        email,
        subject: sanitizedSubject,
        message: sanitizedMessage,
      });

      return NextResponse.json({
        success: true,
        message: "Message received (development mode)",
      });
    }

    // Send email via Resend
    const { Resend } = await import("resend");
    const resend = new Resend(resendApiKey);

    await resend.emails.send({
      from: "Atlas Contact <onboarding@resend.dev>",
      to: "miguel.sevillanoa@gmail.com",
      subject: `[Atlas] ${sanitizedSubject}`,
      replyTo: email,
      text: `
Name: ${sanitizedName}
Email: ${email}
Subject: ${sanitizedSubject}

Message:
${sanitizedMessage}

---
Sent from Atlas Contact Form
      `.trim(),
    });

    return NextResponse.json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
