"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, ExternalLink, Info, MessageSquare, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projectTypesForBooking } from "@/data/services";

interface BookingInterfaceProps {
  defaultProjectType?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

interface BookingResponse {
  ok: boolean;
  delivered?: boolean;
  configurationRequired?: boolean;
  message: string;
  mailtoHref?: string;
  whatsappHref?: string;
  referenceId?: string;
}

function getUpcomingWeekdayOptions(): { value: string; label: string }[] {
  const options: { value: string; label: string }[] = [];
  const now = new Date();
  let offset = 1;
  while (options.length < 10 && offset < 25) {
    const candidate = new Date(now.getTime() + offset * 86400000);
    const weekday = candidate.toLocaleDateString("en-US", {
      weekday: "short",
      timeZone: "Asia/Dhaka",
    });
    if (weekday !== "Fri") {
      options.push({
        value: candidate.toLocaleDateString("en-CA", {
          timeZone: "Asia/Dhaka",
        }),
        label: candidate.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          timeZone: "Asia/Dhaka",
        }),
      });
    }
    offset += 1;
  }
  return options;
}

export function BookingInterface({
  defaultProjectType,
  compact = false,
}: BookingInterfaceProps) {
  const hasExternalScheduler = Boolean(
    siteConfig.booking.schedulingUrl &&
      siteConfig.booking.schedulingUrl.trim().length > 0
  );

  const dateOptions = useMemo(() => getUpcomingWeekdayOptions(), []);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [projectType, setProjectType] = useState(
    defaultProjectType && projectTypesForBooking.includes(defaultProjectType)
      ? defaultProjectType
      : projectTypesForBooking[0]
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const preferredDate = selectedDate ?? dateOptions[0]?.value ?? "";
  const [preferredTime, setPreferredTime] = useState<string>(
    siteConfig.booking.preferredTimeWindows[0]
  );
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formLoadedAtRef = useRef<number>(0);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResponse | null>(null);

  if (hasExternalScheduler) {
    const embedUrl = siteConfig.booking.schedulingUrl;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[#F7EFDF]/20 p-4 text-xs">
          <span className="text-[#8d8676]">
            Live slots in {siteConfig.contact.timezoneLabel}
          </span>
          <a
            href={embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-[#F7EFDF] underline"
          >
            <span>Open scheduler</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <iframe
          src={embedUrl}
          title="Book a Free Meeting — Bhobolila Shango"
          className="h-[640px] w-full border-2 border-[#F7EFDF]/20"
          loading="lazy"
        />
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !description.trim()) {
      setError("Please fill in name, email, phone/WhatsApp, and brief.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          organisation,
          projectType,
          preferredDate,
          preferredTime,
          timezone: siteConfig.contact.timezone,
          description,
          website_url_trap: honeypot,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });
      const data: BookingResponse = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || "Unable to submit meeting request.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please message us on WhatsApp or email.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="space-y-5">
        <div className="flex items-start gap-3">
          {result.delivered ? (
            <CheckCircle2 className="h-6 w-6 text-[#D3302B] shrink-0 mt-0.5" />
          ) : (
            <Info className="h-6 w-6 text-[#D3302B] shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <p className="text-base text-[#F7EFDF]">{result.message}</p>
            {result.referenceId ? (
              <p className="font-mono text-xs text-[#8d8676]">
                Ref: {result.referenceId} · {preferredDate} · {preferredTime}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {result.whatsappHref ? (
            <a
              href={result.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D3302B] px-5 py-2.5 text-xs font-bold uppercase text-[#F7EFDF]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Send on WhatsApp</span>
            </a>
          ) : null}
          {result.mailtoHref ? (
            <a
              href={result.mailtoHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#F7EFDF] px-5 py-2.5 text-xs font-bold uppercase text-[#F7EFDF]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Open Email App</span>
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setResult(null)}
            className="cursor-pointer text-xs underline text-[#8d8676] hover:text-[#F7EFDF]"
          >
            New request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honest Scheduler Status Notice */}
      <p className="border border-[#F7EFDF]/20 p-3 text-xs text-[#8d8676]">
        <strong className="text-[#F7EFDF]">
          Bangladesh Time (GMT+6) · Request Mode:
        </strong>{" "}
        Connect <code className="text-[#F7EFDF]">NEXT_PUBLIC_SCHEDULING_URL</code>{" "}
        for live Calendly/Cal.com slots. Until connected, slots below submit a
        request (not auto-confirmed).
      </p>

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#F7EFDF] block">
          Preferred date
        </span>
        <div className="flex flex-wrap gap-2">
          {dateOptions.slice(0, compact ? 5 : 8).map((opt) => {
            const active = preferredDate === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedDate(opt.value)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#D3302B] text-[#F7EFDF]"
                    : "border border-[#F7EFDF]/25 text-[#8d8676] hover:text-[#F7EFDF]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#F7EFDF] block">
          Preferred window (GMT+6)
        </span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {siteConfig.booking.preferredTimeWindows.map((win) => {
            const active = preferredTime === win;
            return (
              <button
                key={win}
                type="button"
                onClick={() => setPreferredTime(win)}
                className={`cursor-pointer border-2 px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#D3302B] bg-[#D3302B]/20 text-[#F7EFDF]"
                    : "border-[#F7EFDF]/15 text-[#8d8676] hover:border-[#F7EFDF]/40 hover:text-[#F7EFDF]"
                }`}
              >
                {win}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          type="text"
          required
          aria-label="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full name *"
          className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
        />
        <input
          type="email"
          required
          aria-label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email *"
          className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
        />
        <input
          type="tel"
          required
          aria-label="Phone or WhatsApp"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone / WhatsApp *"
          className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
        />
        <input
          type="text"
          aria-label="Company or Organisation"
          value={organisation}
          onChange={(e) => setOrganisation(e.target.value)}
          placeholder="Organisation (optional)"
          className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
        />
      </div>

      <select
        aria-label="Project type"
        value={projectType}
        onChange={(e) => setProjectType(e.target.value)}
        className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] focus:border-[#D3302B] focus:outline-none"
      >
        {projectTypesForBooking.map((t) => (
          <option key={t} value={t} className="bg-[#000000]">
            {t}
          </option>
        ))}
      </select>

      <textarea
        rows={compact ? 3 : 4}
        required
        aria-label="Brief project description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Brief project description *"
        className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
      />

      {error ? (
        <p role="alert" className="text-xs font-semibold text-[#D3302B]">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="pill-cta text-base sm:text-lg px-7 py-3 disabled:opacity-60"
      >
        <span>{submitting ? "Sending..." : "Request free meeting"}</span>
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
