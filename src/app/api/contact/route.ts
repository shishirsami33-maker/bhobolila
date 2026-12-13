import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  dispatchStudioEmail,
  escapeHtml,
  isValidEmail,
} from "@/lib/mailer";

const recentSubmissions = new Map<string, number>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name = "",
      email = "",
      phone = "",
      organisation = "",
      projectType = "",
      message = "",
      website_url_trap = "",
      formLoadedAt = 0,
    } = body ?? {};

    // Honeypot spam protection
    if (typeof website_url_trap === "string" && website_url_trap.trim() !== "") {
      return NextResponse.json(
        { ok: false, message: "Invalid submission detected." },
        { status: 400 }
      );
    }

    // Minimal submission-speed bot check
    if (
      typeof formLoadedAt === "number" &&
      formLoadedAt > 0 &&
      Date.now() - formLoadedAt < 1200
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please take a moment to review your message before sending.",
        },
        { status: 429 }
      );
    }

    // Simple per-IP cooldown
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const lastTs = recentSubmissions.get(ip) ?? 0;
    if (Date.now() - lastTs < 8000) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please wait a few seconds before sending another inquiry.",
        },
        { status: 429 }
      );
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanPhone = String(phone).trim();
    const cleanOrg = String(organisation).trim();
    const cleanType = String(projectType).trim();
    const cleanMessage = String(message).trim();

    if (!cleanName || cleanName.length < 2 || cleanName.length > 120) {
      return NextResponse.json(
        { ok: false, message: "Please provide your full name." },
        { status: 400 }
      );
    }
    if (!isValidEmail(cleanEmail)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!cleanMessage || cleanMessage.length < 10 || cleanMessage.length > 4000) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please include a short message about your story or project (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    recentSubmissions.set(ip, Date.now());

    const subject = `[Bhobolila Shango] New Inquiry: ${cleanType || "General"} — ${cleanName}`;
    const textBody = [
      `New Contact Form Submission — Bhobolila Shango`,
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Phone: ${cleanPhone || "Not provided"}`,
      `Organisation: ${cleanOrg || "Not provided"}`,
      `Project Type: ${cleanType || "Not specified"}`,
      ``,
      `Message:`,
      cleanMessage,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
        <h2 style="margin-bottom: 12px;">New Studio Inquiry — Bhobolila Shango</h2>
        <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(cleanPhone || "Not provided")}</p>
        <p><strong>Organisation:</strong> ${escapeHtml(cleanOrg || "Not provided")}</p>
        <p><strong>Project Type:</strong> ${escapeHtml(cleanType || "Not specified")}</p>
        <hr style="margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(cleanMessage)}</p>
      </div>
    `;

    const dispatch = await dispatchStudioEmail({
      subject,
      replyTo: cleanEmail,
      textBody,
      htmlBody,
    });

    const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(textBody)}`;
    const whatsappHref = `https://wa.me/8801315349233?text=${encodeURIComponent(
      `Hello Bhobolila Shango,\nName: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone || "-"}\nProject Type: ${cleanType || "-"}\n\n${cleanMessage}`
    )}`;

    if (dispatch.delivered) {
      return NextResponse.json({
        ok: true,
        delivered: true,
        message: `Your message has been delivered to ${siteConfig.contact.email}. We will respond shortly.`,
      });
    }

    if (dispatch.configurationRequired) {
      return NextResponse.json({
        ok: true,
        delivered: false,
        configurationRequired: true,
        message: `Your inquiry passed validation, but server email delivery (RESEND_API_KEY or SMTP credentials in .env.local) has not been configured yet. You can send this message directly via WhatsApp or your email app below.`,
        mailtoHref,
        whatsappHref,
      });
    }

    return NextResponse.json(
      {
        ok: false,
        message:
          "The mail server could not deliver your message right now. Please contact us directly via WhatsApp or email.",
        mailtoHref,
        whatsappHref,
      },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
