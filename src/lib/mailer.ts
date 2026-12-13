import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

export interface EmailDispatchPayload {
  subject: string;
  replyTo: string;
  textBody: string;
  htmlBody: string;
}

export interface EmailDispatchResult {
  delivered: boolean;
  provider?: "resend" | "smtp";
  configurationRequired?: boolean;
  error?: string;
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Dispatches an email to the configured studio inbox using Resend or SMTP.
 * Returns { delivered: false, configurationRequired: true } if neither
 * transport is configured yet, so callers never falsely claim delivery.
 */
export async function dispatchStudioEmail(
  payload: EmailDispatchPayload
): Promise<EmailDispatchResult> {
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.contact.email;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "Bhobolila Shango <onboarding@resend.dev>";
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.replyTo,
          subject: payload.subject,
          text: payload.textBody,
          html: payload.htmlBody,
        }),
      });
      if (!res.ok) {
        const body = await res.text();
        return {
          delivered: false,
          provider: "resend",
          error: `Resend rejected request (${res.status}): ${body.slice(0, 160)}`,
        };
      }
      return { delivered: true, provider: "resend" };
    } catch (err) {
      return {
        delivered: false,
        provider: "resend",
        error: err instanceof Error ? err.message : "Resend transport error",
      };
    }
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT || "465");
    const secure = process.env.SMTP_SECURE !== "false";
    const fromEmail = process.env.SMTP_FROM_EMAIL?.trim() || smtpUser;

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.textBody,
        html: payload.htmlBody,
      });

      return { delivered: true, provider: "smtp" };
    } catch (err) {
      return {
        delivered: false,
        provider: "smtp",
        error: err instanceof Error ? err.message : "SMTP transport error",
      };
    }
  }

  return {
    delivered: false,
    configurationRequired: true,
  };
}
