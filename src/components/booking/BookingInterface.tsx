"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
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

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return "Pick a date";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getInitialDates() {
  const now = new Date();
  const todayIso = now.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowIso = tomorrow.toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
  });
  const [y, m] = tomorrowIso.split("-").map(Number);
  return { todayIso, tomorrowIso, initY: y, initM: m - 1 };
}

export function BookingInterface({
  defaultProjectType,
  compact = false,
}: BookingInterfaceProps) {
  const [{ todayIso, tomorrowIso, initY, initM }] = useState(() =>
    getInitialDates()
  );

  const [viewYear, setViewYear] = useState(initY);
  const [viewMonth, setViewMonth] = useState(initM);
  const [preferredDate, setPreferredDate] = useState(tomorrowIso);

  const [preferredTime, setPreferredTime] = useState<string>(
    siteConfig.booking.preferredTimeWindows[0]
  );
  const [projectType, setProjectType] = useState(
    defaultProjectType && projectTypesForBooking.includes(defaultProjectType)
      ? defaultProjectType
      : projectTypesForBooking[0]
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formLoadedAtRef = useRef<number>(0);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [deliveredSuccess, setDeliveredSuccess] = useState<string | null>(null);

  // Build calendar cells for current viewMonth / viewYear
  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{
      day: number | null;
      iso?: string;
      disabled?: boolean;
    }> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = toIsoDate(viewYear, viewMonth, d);
      cells.push({
        day: d,
        iso,
        disabled: iso < todayIso,
      });
    }
    return cells;
  }, [todayIso, viewMonth, viewYear]);

  const monthTitle = useMemo(() => {
    return new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }, [viewMonth, viewYear]);

  const prevMonth = () => {
    if (viewYear === initY && viewMonth <= initM) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const readableDate = formatReadableDate(preferredDate);

  const prefilledWhatsapp = `https://wa.me/8801315349233?text=${encodeURIComponent(
    `Hello Bhobolila Shango, I'd like to book a free meeting.\nDate: ${readableDate}\nTime: ${preferredTime}\nProject: ${projectType}\nName: ${
      fullName || "-"
    }\nEmail: ${email || "-"}\nPhone: ${phone || "-"}${
      organisation ? `\nOrganisation: ${organisation}` : ""
    }\n\nBrief: ${description || "-"}`
  )}`;

  const prefilledMailto = `mailto:${
    siteConfig.contact.email
  }?subject=${encodeURIComponent(
    `[Meeting Request] ${readableDate} — ${fullName || projectType}`
  )}&body=${encodeURIComponent(
    `Hello Bhobolila Shango,\n\nI would like to book a free meeting.\n\nPreferred Date: ${readableDate}\nPreferred Time: ${preferredTime}\nProject Type: ${projectType}\nName: ${
      fullName || "-"
    }\nEmail: ${email || "-"}\nPhone / WhatsApp: ${phone || "-"}\nOrganisation: ${
      organisation || "-"
    }\n\nBrief:\n${description || "-"}`
  )}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setDeliveredSuccess(null);

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !description.trim()
    ) {
      setError(
        "Please fill in your name, email, phone/WhatsApp, and a short project brief."
      );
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
      if (res.ok && data.ok && data.delivered) {
        setDeliveredSuccess(data.message);
      } else if (!res.ok && res.status === 400) {
        setError(data.message || "Please check your booking details.");
      } else {
        // No booking/email integration active -> show the requested Server Error popup
        setShowErrorPopup(true);
      }
    } catch {
      setShowErrorPopup(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (deliveredSuccess) {
    return (
      <div className="border-2 border-[#F7EFDF]/30 bg-[#000000] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#D3302B] shrink-0 mt-0.5" />
          <div>
            <p className="d text-2xl text-[#F7EFDF]">Request sent</p>
            <p className="mt-1 text-sm text-[#8d8676]">{deliveredSuccess}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDeliveredSuccess(null)}
          className="cursor-pointer text-xs font-bold uppercase underline text-[#F7EFDF] hover:text-[#D3302B]"
        >
          Book another session
        </button>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-7" noValidate>
        {/* Live Interactive Booking Slate Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F7EFDF] px-4 py-3 text-[#000000]">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D3302B]" />
            <span>SLATE: {readableDate}</span>
          </div>
          <span className="text-xs font-bold text-[#000000]/75">
            {preferredTime}
          </span>
        </div>

        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Interactive Calendar + Time Windows */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Interactive Month Calendar */}
          <div className="md:col-span-7 border-2 border-[#F7EFDF]/25 bg-[#050505] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F7EFDF]">
                <CalendarIcon className="h-3.5 w-3.5 text-[#D3302B]" />
                <span>{monthTitle}</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous month"
                  disabled={viewYear === initY && viewMonth <= initM}
                  onClick={prevMonth}
                  className="cursor-pointer border border-[#F7EFDF]/25 p-1 text-[#F7EFDF] hover:border-[#D3302B] disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={nextMonth}
                  className="cursor-pointer border border-[#F7EFDF]/25 p-1 text-[#F7EFDF] hover:border-[#D3302B]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-[#8d8676] mb-1.5">
              {WEEKDAYS.map((w) => (
                <span key={w} className="py-1">
                  {w}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((cell, idx) => {
                if (!cell.day || !cell.iso) {
                  return <div key={`empty-${idx}`} className="h-9" />;
                }
                const isSelected = preferredDate === cell.iso;
                const isToday = cell.iso === todayIso;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={cell.disabled}
                    onClick={() => setPreferredDate(cell.iso!)}
                    className={`h-9 text-xs font-bold transition-all ${
                      cell.disabled
                        ? "text-[#8d8676]/25 cursor-not-allowed"
                        : isSelected
                        ? "bg-[#D3302B] text-[#F7EFDF] scale-105 cursor-pointer"
                        : isToday
                        ? "border border-[#F7EFDF] text-[#F7EFDF] hover:bg-[#F7EFDF] hover:text-[#000000] cursor-pointer"
                        : "text-[#F7EFDF] hover:bg-[#F7EFDF]/15 cursor-pointer"
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Windows */}
          <div className="md:col-span-5 space-y-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F7EFDF]">
              <Clock className="h-3.5 w-3.5 text-[#D3302B]" />
              <span>Select Time (GMT+6)</span>
            </span>

            <div className="grid grid-cols-1 gap-2">
              {siteConfig.booking.preferredTimeWindows.map((win) => {
                const active = preferredTime === win;
                return (
                  <button
                    key={win}
                    type="button"
                    onClick={() => setPreferredTime(win)}
                    className={`cursor-pointer border-2 px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                      active
                        ? "border-[#D3302B] bg-[#D3302B] text-[#F7EFDF]"
                        : "border-[#F7EFDF]/20 bg-[#050505] text-[#F7EFDF]/85 hover:border-[#F7EFDF]"
                    }`}
                  >
                    {win}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Interactive Project Type Pills */}
        <div className="space-y-2.5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#F7EFDF] block">
            What are we making?
          </span>
          <div className="flex flex-wrap gap-2">
            {projectTypesForBooking.map((t) => {
              const active = projectType === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setProjectType(t)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? "bg-[#F7EFDF] text-[#000000]"
                      : "border border-[#F7EFDF]/25 text-[#8d8676] hover:border-[#F7EFDF] hover:text-[#F7EFDF]"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Editorial Underline Inputs */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <input
            type="text"
            required
            aria-label="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name *"
            className="w-full border-b-2 border-[#F7EFDF]/30 bg-transparent py-2.5 text-sm font-semibold text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
          />
          <input
            type="email"
            required
            aria-label="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address *"
            className="w-full border-b-2 border-[#F7EFDF]/30 bg-transparent py-2.5 text-sm font-semibold text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
          />
          <input
            type="tel"
            required
            aria-label="Phone or WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp *"
            className="w-full border-b-2 border-[#F7EFDF]/30 bg-transparent py-2.5 text-sm font-semibold text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
          />
          <input
            type="text"
            aria-label="Company or Organisation"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="Brand / Organisation (optional)"
            className="w-full border-b-2 border-[#F7EFDF]/30 bg-transparent py-2.5 text-sm font-semibold text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
          />
        </div>

        <textarea
          rows={compact ? 2 : 3}
          required
          aria-label="Brief project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief project description *"
          className="w-full border-b-2 border-[#F7EFDF]/30 bg-transparent py-2.5 text-sm font-semibold text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
        />

        {error ? (
          <p role="alert" className="text-xs font-bold text-[#D3302B]">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          data-cursor
          className="pill-cta text-lg sm:text-xl px-7 py-3.5 disabled:opacity-60"
        >
          <span>{submitting ? "Submitting..." : "Confirm booking"}</span>
          <Send className="h-4 w-4" />
        </button>
      </form>

      {/* POP-UP MESSAGE ON SUBMIT WHEN NO INTEGRATION IS CONNECTED */}
      {showErrorPopup ? (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="booking-error-popup-title"
          onClick={() => setShowErrorPopup(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border-2 border-[#D3302B] bg-[#000000] p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D3302B] text-[#F7EFDF]">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#D3302B]">
                    Server Error
                  </p>
                  <h3
                    id="booking-error-popup-title"
                    className="d text-2xl sm:text-3xl text-[#F7EFDF]"
                  >
                    Booking server unavailable
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setShowErrorPopup(false)}
                className="cursor-pointer p-1 text-[#8d8676] hover:text-[#F7EFDF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-base text-[#F7EFDF]/90">
              Server error — please contact us directly through{" "}
              <strong className="text-[#F7EFDF]">Email</strong>,{" "}
              <strong className="text-[#F7EFDF]">WhatsApp</strong>, or knock on
              our <strong className="text-[#F7EFDF]">social handles</strong>{" "}
              with your selected date ({readableDate}).
            </p>

            {/* Quick 1-click pre-filled WhatsApp & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={prefilledWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D3302B] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#F7EFDF] hover:bg-[#F7EFDF] hover:text-[#000000] transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={prefilledMailto}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#F7EFDF] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#F7EFDF] hover:bg-[#F7EFDF] hover:text-[#000000] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Email Us</span>
              </a>
            </div>

            {/* Social Handles */}
            <div className="border-t border-[#F7EFDF]/20 pt-4 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#8d8676]">
                Or knock on our social handles
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.socialLinks
                  .filter((s) => s.url)
                  .map((s) => (
                    <a
                      key={s.id}
                      href={s.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#F7EFDF]/30 px-3.5 py-1.5 text-xs font-bold text-[#F7EFDF] hover:border-[#D3302B] hover:bg-[#D3302B] transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
