"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Info, MessageSquare, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useBookingModal } from "@/components/providers/BookingModalContext";

const BRIEF_FORMATS = [
  "Brand Film",
  "Short Film",
  "Documentary",
  "Reels & Social",
  "Screenwriting",
  "Full Campaign",
];

const BRIEF_STAGES = [
  "Just a spark",
  "Script ready",
  "Ready to shoot",
  "Post-production",
];

interface ContactResponse {
  ok: boolean;
  delivered?: boolean;
  configurationRequired?: boolean;
  message: string;
  mailtoHref?: string;
  whatsappHref?: string;
}

export function ContactClient() {
  const { openBooking } = useBookingModal();

  const [selectedFormat, setSelectedFormat] = useState(BRIEF_FORMATS[0]);
  const [selectedStage, setSelectedStage] = useState(BRIEF_STAGES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formLoadedAtRef = useRef<number>(0);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactResponse | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Tell us your name, email, and what we are making together.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organisation,
          projectType: `${selectedFormat} (${selectedStage})`,
          message,
          website_url_trap: honeypot,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });
      const data: ContactResponse = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || "Could not send message.");
      } else {
        setResult(data);
        if (data.delivered) {
          setName("");
          setEmail("");
          setPhone("");
          setOrganisation("");
          setMessage("");
        }
      }
    } catch {
      setError("Network error. Message us directly on WhatsApp or email.");
    } finally {
      setSubmitting(false);
    }
  }

  const instantWhatsappUrl = `https://wa.me/8801315349233?text=${encodeURIComponent(
    `Hello Bhobolila Shango!\nFormat: ${selectedFormat}\nStage: ${selectedStage}${
      name ? `\nName: ${name}` : ""
    }${organisation ? `\nBrand: ${organisation}` : ""}${
      message ? `\n\n${message}` : ""
    }`
  )}`;

  return (
    <>
      {/* 1. HERO + INTERACTIVE RED-SWEEP DIRECTORY ROWS (#000000) */}
      <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-20 md:pt-40">
        <div className="flex items-center gap-2.5">
          <Image
            src={siteConfig.brand.logo.trademarkSrc}
            alt={siteConfig.brand.logo.trademarkAlt}
            width={24}
            height={27}
            unoptimized
            className="h-6 w-auto object-contain"
          />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D3302B]">
            Studio Desk · {siteConfig.contact.streetAddress}
          </p>
        </div>

        <h1 className="d mt-4 text-[clamp(48px,9.5vw,148px)]">
          Roll camera.
          <br />
          Talk to us.
        </h1>

        {/* Tactile Red-Sweep Channel Rows */}
        <ul className="rows">
          <li
            tabIndex={0}
            data-cursor
            onClick={() => window.open(siteConfig.contact.whatsappHref, "_blank")}
          >
            <h2 className="d">WhatsApp &amp; Call</h2>
            <p className="text-lg font-bold text-[#F7EFDF]">
              {siteConfig.contact.phonePrimaryDisplay} · Instant studio line →
            </p>
          </li>

          <li
            tabIndex={0}
            data-cursor
            onClick={() => {
              window.location.href = `mailto:${siteConfig.contact.email}`;
            }}
          >
            <h2 className="d">Studio Email</h2>
            <p className="text-lg font-bold text-[#F7EFDF] break-all">
              {siteConfig.contact.email} →
            </p>
          </li>

          <li tabIndex={0} data-cursor onClick={() => openBooking()}>
            <h2 className="d">Free Meeting</h2>
            <p className="text-lg font-bold text-[#F7EFDF]">
              30-min discovery session (Bangladesh Time) →
            </p>
          </li>

          <li tabIndex={0}>
            <h2 className="d">Address</h2>
            <p className="text-lg font-bold text-[#F7EFDF]">
              {siteConfig.contact.streetAddress}
            </p>
          </li>
        </ul>

        {/* Social Pill Strip */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {siteConfig.socialLinks
            .filter((s) => s.url)
            .map((social) => (
              <a
                key={social.id}
                href={social.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#F7EFDF]/35 px-5 py-2.5 text-sm font-bold text-[#F7EFDF] hover:border-[#D3302B] hover:bg-[#D3302B] transition-colors"
              >
                <span>{social.label}</span>
                <span className="text-xs opacity-75">{social.handle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
        </div>
      </section>

      {/* 2. INTERACTIVE PRODUCTION SLATE BRIEF (#F7EFDF Paper) */}
      <section className="section-pad bg-[#F7EFDF] text-[#000000]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#000000] pb-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#D3302B]">
              Interactive Pitch Slate
            </span>
            <h2 className="d mt-2 text-[clamp(42px,8vw,112px)]">
              Send a brief.
            </h2>
          </div>

          {/* Live Clapperboard Slate Strip */}
          <div className="border-2 border-[#000000] bg-[#000000] px-4 py-2.5 text-xs font-mono uppercase text-[#F7EFDF]">
            <span className="text-[#D3302B] font-bold">SLATE:</span>{" "}
            {selectedFormat} / {selectedStage}
          </div>
        </div>

        {result ? (
          <div className="mt-10 border-2 border-[#000000] bg-white p-8 space-y-5 max-w-3xl">
            <div className="flex items-start gap-3">
              {result.delivered ? (
                <CheckCircle2 className="h-6 w-6 text-[#D3302B] shrink-0 mt-0.5" />
              ) : (
                <Info className="h-6 w-6 text-[#D3302B] shrink-0 mt-0.5" />
              )}
              <p className="text-base font-semibold text-[#000000]">
                {result.message}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {result.whatsappHref ? (
                <a
                  href={result.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#D3302B] px-6 py-3 text-xs font-bold uppercase text-[#F7EFDF]"
                >
                  Send via WhatsApp
                </a>
              ) : null}
              {result.mailtoHref ? (
                <a
                  href={result.mailtoHref}
                  className="rounded-full border-2 border-[#000000] px-6 py-3 text-xs font-bold uppercase text-[#000000]"
                >
                  Open Email App
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => setResult(null)}
                className="cursor-pointer text-xs font-bold underline text-[#000000]/70 hover:text-[#000000]"
              >
                Write another brief
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-10 max-w-4xl" noValidate>
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Interactive Format Pills */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest block">
                01. What are we making?
              </span>
              <div className="flex flex-wrap gap-2.5">
                {BRIEF_FORMATS.map((fmt) => {
                  const active = selectedFormat === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setSelectedFormat(fmt)}
                      className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                        active
                          ? "bg-[#D3302B] text-[#F7EFDF] scale-[1.03]"
                          : "border-2 border-[#000000] text-[#000000] hover:bg-[#000000] hover:text-[#F7EFDF]"
                      }`}
                    >
                      {fmt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Stage Pills */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest block">
                02. Where is the project right now?
              </span>
              <div className="flex flex-wrap gap-2.5">
                {BRIEF_STAGES.map((stg) => {
                  const active = selectedStage === stg;
                  return (
                    <button
                      key={stg}
                      type="button"
                      onClick={() => setSelectedStage(stg)}
                      className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                        active
                          ? "bg-[#000000] text-[#F7EFDF] scale-[1.03]"
                          : "border-2 border-[#000000]/40 text-[#000000] hover:border-[#000000]"
                      }`}
                    >
                      {stg}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editorial Underline Inputs */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <input
                type="text"
                required
                aria-label="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name *"
                className="w-full border-b-2 border-[#000000] bg-transparent py-3 text-lg font-semibold text-[#000000] placeholder:text-[#000000]/45 focus:border-[#D3302B] focus:outline-none"
              />
              <input
                type="email"
                required
                aria-label="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address *"
                className="w-full border-b-2 border-[#000000] bg-transparent py-3 text-lg font-semibold text-[#000000] placeholder:text-[#000000]/45 focus:border-[#D3302B] focus:outline-none"
              />
              <input
                type="tel"
                aria-label="Phone or WhatsApp"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                className="w-full border-b-2 border-[#000000] bg-transparent py-3 text-lg font-semibold text-[#000000] placeholder:text-[#000000]/45 focus:border-[#D3302B] focus:outline-none"
              />
              <input
                type="text"
                aria-label="Brand or Organisation"
                value={organisation}
                onChange={(e) => setOrganisation(e.target.value)}
                placeholder="Brand / Organisation (optional)"
                className="w-full border-b-2 border-[#000000] bg-transparent py-3 text-lg font-semibold text-[#000000] placeholder:text-[#000000]/45 focus:border-[#D3302B] focus:outline-none"
              />
            </div>

            <textarea
              rows={3}
              required
              aria-label="Story or Project Idea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us the idea, timeline, or vibe *"
              className="w-full border-b-2 border-[#000000] bg-transparent py-3 text-lg font-semibold text-[#000000] placeholder:text-[#000000]/45 focus:border-[#D3302B] focus:outline-none"
            />

            {error ? (
              <p role="alert" className="text-sm font-bold text-[#D3302B]">
                {error}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                data-cursor
                className="pill-cta text-xl sm:text-2xl px-8 py-4 hover:bg-[#000000] hover:text-[#F7EFDF] disabled:opacity-60"
              >
                <span>{submitting ? "Sending..." : "Send brief"}</span>
                <Send className="h-5 w-5" />
              </button>

              <a
                href={instantWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#000000] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#000000] hover:bg-[#000000] hover:text-[#F7EFDF] transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Pitch on WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
