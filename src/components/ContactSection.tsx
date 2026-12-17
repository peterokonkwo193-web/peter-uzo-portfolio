"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  BOOKING_URL,
  BUDGET_OPTIONS_FOR_FORM,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PROJECT_TYPES_FOR_FORM,
  UPWORK_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

interface ContactResponse {
  ok?: boolean;
  delivered?: boolean;
  message?: string;
  error?: string;
  mailtoUrl?: string;
  whatsappUrl?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          businessName,
          projectType,
          budget,
          description,
        }),
      });

      const data = (await res.json()) as ContactResponse;
      if (!res.ok || !data.ok) {
        setError(data.error || "Please check your details and try again.");
      } else {
        setResult(data);
        if (data.delivered) {
          setName("");
          setEmail("");
          setBusinessName("");
          setProjectType("");
          setBudget("");
          setDescription("");
        }
      }
    } catch {
      setError(
        "Network error submitting your brief. You can reach me directly via WhatsApp, Email, or Cal.com."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Contact Peter Uzo
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#6b8fff] bg-clip-text text-transparent">
              Impactful
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            Share your project details below, message me directly on WhatsApp or email, or book a 15 minute discovery call to talk through scope and next steps.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-2">
                Direct Channels
              </h3>
              <p className="text-sm text-[#B5B5BE] leading-relaxed mb-6">
                Whether you need a high converting business website, an industry platform, or an AI powered web application, choose whichever channel is fastest for you.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-[#305FF6]/35 bg-[#305FF6]/10 p-4 transition-all hover:border-[#305FF6] hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#305FF6] text-white">
                  <Calendar className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#B5B5BE]">
                    Book a 15 Minute Discovery Call
                  </span>
                  <span className="block truncate text-sm font-semibold text-white">
                    cal.com/peter-uzo-pifqyp/15min
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#305FF6] shrink-0" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#B5B5BE]">WhatsApp</span>
                  <span className="block truncate text-sm font-medium text-white">
                    {WHATSAPP_DISPLAY}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#305FF6]/15 text-[#305FF6]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#B5B5BE]">Email</span>
                  <span className="block truncate text-sm font-medium text-white">
                    {EMAIL}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#305FF6]/15 text-[#305FF6]">
                  <Instagram className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#B5B5BE]">Instagram</span>
                  <span className="block truncate text-sm font-medium text-white">
                    {INSTAGRAM_HANDLE}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1D57CE]/20 text-[#6b8fff]">
                  <Linkedin className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#B5B5BE]">LinkedIn</span>
                  <span className="block truncate text-sm font-medium text-white">
                    Connect on LinkedIn
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={UPWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500/15 text-green-400">
                  <Briefcase className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#B5B5BE]">Upwork</span>
                  <span className="block truncate text-sm font-medium text-white">
                    Hire on Upwork
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#1E1E21]/85 p-6 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-2">
                Project Inquiry Form
              </h3>
              <p className="text-xs sm:text-sm text-[#B5B5BE] mb-6">
                Tell me what you want to build, your target timeline, and any live reference links.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#B5B5BE] mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#B5B5BE] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold text-[#B5B5BE] mb-2"
                    >
                      Business Name (optional)
                    </label>
                    <input
                      id="contact-business"
                      name="businessName"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Company or startup name"
                      className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold text-[#B5B5BE] mb-2"
                    >
                      Project Budget (optional)
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#305FF6]"
                    >
                      <option value="">Select an option...</option>
                      {BUDGET_OPTIONS_FOR_FORM.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-semibold text-[#B5B5BE] mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#305FF6]"
                  >
                    <option value="" disabled>
                      Select a project type...
                    </option>
                    {PROJECT_TYPES_FOR_FORM.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-semibold text-[#B5B5BE] mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="contact-details"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    rows={4}
                    placeholder="Share your goals, key pages or features needed, and timeline..."
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6] resize-y"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs sm:text-sm text-red-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {result && result.ok && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs sm:text-sm text-emerald-100 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{result.message}</span>
                    </div>

                    {!result.delivered && (
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {result.mailtoUrl && (
                          <a
                            href={result.mailtoUrl}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#305FF6] hover:bg-[#1D57CE] px-4 py-2 text-xs font-semibold text-white transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send via Email App</span>
                          </a>
                        )}
                        {result.whatsappUrl && (
                          <a
                            href={result.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Send via WhatsApp</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={loading}
                  className="w-full"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {loading
                      ? "Preparing Your Inquiry..."
                      : "Send Project Inquiry"}
                  </span>
                </MagneticButton>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
