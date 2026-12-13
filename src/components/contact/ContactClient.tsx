"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Info, MessageSquare, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projectTypesForBooking } from "@/data/services";
import { useBookingModal } from "@/components/providers/BookingModalContext";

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

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [projectType, setProjectType] = useState(projectTypesForBooking[0]);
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
      setError("Please fill in your name, email, and message.");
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
          projectType,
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
      setError("Network error. Try WhatsApp or email directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-24 md:pt-40">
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
          Contact
        </p>
      </div>
      <h1 className="d mt-4 text-[clamp(48px,9.5vw,144px)]">
        Got a brief?
        <br />
        Bring it.
      </h1>
      <p className="mt-5 text-[18px] text-[#8d8676]">
        Have a project, story or idea? Write to us or book a free meeting.
      </p>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Direct Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border-t-2 border-[#F7EFDF] divide-y divide-[#F7EFDF]/20">
            <div className="py-4">
              <span className="text-xs uppercase tracking-wider text-[#8d8676] block">
                Email
              </span>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-lg font-semibold hover:text-[#D3302B] break-all"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="py-4">
              <span className="text-xs uppercase tracking-wider text-[#8d8676] block">
                WhatsApp
              </span>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold hover:text-[#D3302B]"
              >
                {siteConfig.contact.whatsappDisplay}
              </a>
            </div>
            <div className="py-4">
              <span className="text-xs uppercase tracking-wider text-[#8d8676] block">
                Phone
              </span>
              <p className="text-lg font-semibold">
                <a
                  href={siteConfig.contact.phonePrimaryHref}
                  className="hover:text-[#D3302B]"
                >
                  {siteConfig.contact.phonePrimaryDisplay}
                </a>{" "}
                ·{" "}
                <a
                  href={siteConfig.contact.phoneSecondaryHref}
                  className="hover:text-[#D3302B]"
                >
                  {siteConfig.contact.phoneSecondaryDisplay}
                </a>
              </p>
            </div>
            <div className="py-4">
              <span className="text-xs uppercase tracking-wider text-[#8d8676] block">
                Location
              </span>
              <p className="text-lg font-semibold">
                {siteConfig.contact.streetAddress
                  ? `${siteConfig.contact.streetAddress}, ${siteConfig.contact.location}`
                  : siteConfig.contact.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#F7EFDF] px-5 py-2.5 text-sm font-bold hover:bg-[#F7EFDF] hover:text-[#000000] transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="cursor-pointer rounded-full bg-[#D3302B] px-5 py-2.5 text-sm font-bold text-[#F7EFDF] hover:bg-[#F7EFDF] hover:text-[#000000] transition-colors"
            >
              Book a free meeting
            </button>
          </div>
        </div>

        {/* Minimal Form */}
        <div className="lg:col-span-7 border-2 border-[#F7EFDF]/25 p-6 sm:p-8">
          {result ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                {result.delivered ? (
                  <CheckCircle2 className="h-6 w-6 text-[#D3302B] shrink-0 mt-0.5" />
                ) : (
                  <Info className="h-6 w-6 text-[#D3302B] shrink-0 mt-0.5" />
                )}
                <p className="text-base text-[#F7EFDF]">{result.message}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {result.whatsappHref ? (
                  <a
                    href={result.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#D3302B] px-5 py-2.5 text-xs font-bold uppercase text-[#F7EFDF]"
                  >
                    Send on WhatsApp
                  </a>
                ) : null}
                {result.mailtoHref ? (
                  <a
                    href={result.mailtoHref}
                    className="rounded-full border border-[#F7EFDF] px-5 py-2.5 text-xs font-bold uppercase text-[#F7EFDF]"
                  >
                    Open Email App
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="cursor-pointer text-xs underline text-[#8d8676] hover:text-[#F7EFDF]"
                >
                  New message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  aria-label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name *"
                  className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  aria-label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email *"
                  className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
                />
                <input
                  type="tel"
                  aria-label="Phone or WhatsApp"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp"
                  className="w-full border-2 border-[#F7EFDF]/20 bg-[#000000] px-4 py-3 text-sm text-[#F7EFDF] placeholder:text-[#8d8676] focus:border-[#D3302B] focus:outline-none"
                />
                <input
                  type="text"
                  aria-label="Organisation"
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
                rows={4}
                required
                aria-label="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your project *"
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
                <span>{submitting ? "Sending..." : "Send message"}</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
