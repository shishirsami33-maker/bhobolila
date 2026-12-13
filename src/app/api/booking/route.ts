import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  dispatchStudioEmail,
  escapeHtml,
  isValidEmail,
} from "@/lib/mailer";

const recentBookings = new Map<string, number>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName = "",
      email = "",
      phone = "",
      organisation = "",
      projectType = "",
      preferredDate = "",
      preferredTime = "",
      timezone = siteConfig.contact.timezone,
      description = "",
      website_url_trap = "",
      formLoadedAt = 0,
    } = body ?? {};

    // Honeypot anti-spam
    if (typeof website_url_trap === "string" && website_url_trap.trim() !== "") {
      return NextResponse.json(
        { ok: false, message: "Invalid submission detected." },
        { status: 400 }
      );
    }

    if (
      typeof formLoadedAt === "number" &&
      formLoadedAt > 0 &&
      Date.now() - formLoadedAt < 1200
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review your meeting request details before submitting.",
        },
        { status: 429 }
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const lastTs = recentBookings.get(ip) ?? 0;
    if (Date.now() - lastTs < 8000) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please wait a few seconds before submitting another request.",
        },
        { status: 429 }
      );
    }

    const cleanName = String(fullName).trim();
    const cleanEmail = String(email).trim();
    const cleanPhone = String(phone).trim();
    const cleanOrg = String(organisation).trim();
    const cleanType = String(projectType).trim();
    const cleanDate = String(preferredDate).trim();
    const cleanTime = String(preferredTime).trim();
    const cleanTz = String(timezone).trim() || siteConfig.contact.timezone;
    const cleanDesc = String(description).trim();

    if (!cleanName || cleanName.length < 2 || cleanName.length > 120) {
      return NextResponse.json(
        { ok: false, message: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!isValidEmail(cleanEmail)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!cleanPhone || cleanPhone.length < 6) {
      return NextResponse.json(
        { ok: false, message: "Please enter your phone or WhatsApp number." },
        { status: 400 }
      );
    }
    if (!cleanDate || !cleanTime) {
      return NextResponse.json(
        { ok: false, message: "Please select a preferred date and time window." },
        { status: 400 }
      );
    }
    if (!cleanDesc || cleanDesc.length < 8) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please provide a brief description of your project.",
        },
        { status: 400 }
      );
    }

    recentBookings.set(ip, Date.now());
    const referenceId = `BS-${Date.now().toString(36).toUpperCase()}`;

    const subject = `[Bhobolila Shango] Meeting Request (${cleanDate}) — ${cleanName}`;
    const textBody = [
      `New Free Introductory Meeting Request`,
      `Reference: ${referenceId}`,
      `Full Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Phone / WhatsApp: ${cleanPhone}`,
      `Organisation: ${cleanOrg || "Not provided"}`,
      `Project Type: ${cleanType}`,
      `Preferred Date: ${cleanDate}`,
      `Preferred Time Window: ${cleanTime}`,
      `Time Zone: ${cleanTz}`,
      ``,
      `Brief Project Description:`,
      cleanDesc,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
        <h2>New Free Meeting Request — Bhobolila Shango</h2>
        <p><strong>Reference:</strong> ${escapeHtml(referenceId)}</p>
        <p><strong>Full Name:</strong> ${escapeHtml(cleanName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(cleanPhone)}</p>
        <p><strong>Organisation:</strong> ${escapeHtml(cleanOrg || "Not provided")}</p>
        <p><strong>Project Type:</strong> ${escapeHtml(cleanType)}</p>
        <p><strong>Preferred Date:</strong> ${escapeHtml(cleanDate)}</p>
        <p><strong>Preferred Time Window:</strong> ${escapeHtml(cleanTime)} (${escapeHtml(cleanTz)})</p>
        <hr style="margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(cleanDesc)}</p>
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
      `Hello Bhobolila Shango, I would like to book a free meeting.\nRef: ${referenceId}\nName: ${cleanName}\nDate: ${cleanDate}\nWindow: ${cleanTime}\nProject: ${cleanType}\n\n${cleanDesc}`
    )}`;

    if (dispatch.delivered) {
      return NextResponse.json({
        ok: true,
        delivered: true,
        referenceId,
        message: `Your meeting request has been sent to ${siteConfig.contact.email}. Because live external calendar sync is not yet connected, our producer will email or message you to confirm the exact slot in Bangladesh Time (GMT+6) and share rescheduling options.`,
      });
    }

    if (dispatch.configurationRequired) {
      return NextResponse.json({
        ok: true,
        delivered: false,
        configurationRequired: true,
        referenceId,
        message: `Neither an external scheduling provider (NEXT_PUBLIC_SCHEDULING_URL) nor server email delivery (RESEND_API_KEY / SMTP) is configured in this environment yet, so this slot is not confirmed automatically. Send your prepared meeting brief directly via WhatsApp or your email app below.`,
        mailtoHref,
        whatsappHref,
      });
    }

    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to transmit your meeting request right now. Please reach us directly on WhatsApp or email.",
      },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid booking request payload." },
      { status: 400 }
    );
  }
}
