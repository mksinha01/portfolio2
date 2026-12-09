"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { profileData } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "mailto">("idle");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please provide a brief subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (endpoint) {
      setStatus("submitting");
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          setStatus("sent");
          setForm({ name: "", email: "", subject: "", message: "" });
          return;
        }
      } catch {
        // Fall back to mailto below if configured endpoint fails
      }
    }

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Hi Manoj,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profileData.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus("mailto");
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left direct contact cards */}
          <div className="lg:col-span-5">
            <span className="inline-block rotate-1 border border-[#141414] bg-[#B5E5CF] px-3.5 py-1 font-hand text-xl font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
              07 // say hello
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Have an interesting idea? Let&apos;s build something intelligent.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Open to AI Engineering internships, Generative AI &amp; Agentic systems projects,
              research collaborations, and engineering conversations.
            </p>

            <div className="mt-7 space-y-3.5">
              {/* Primary Email */}
              <div className="crayon-card flex items-center justify-between gap-3 rounded-xl p-4">
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#141414] bg-[#F6C846] text-[#141414]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Primary Email
                    </p>
                    <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                      {profileData.contact.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText("personal", profileData.contact.email)}
                  aria-label="Copy primary email"
                  className="crayon-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-primary)] text-[var(--text-primary)] cursor-pointer"
                >
                  {copiedKey === "personal" ? (
                    <Check className="h-4 w-4 text-[#16A34A]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* College Email */}
              <div className="crayon-card flex items-center justify-between gap-3 rounded-xl p-4">
                <a
                  href={`mailto:${profileData.contact.collegeEmail}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#141414] bg-[#BAE6FD] text-[#141414]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      University Email (CSVTU)
                    </p>
                    <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                      {profileData.contact.collegeEmail}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText("college", profileData.contact.collegeEmail)}
                  aria-label="Copy university email"
                  className="crayon-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-primary)] text-[var(--text-primary)] cursor-pointer"
                >
                  {copiedKey === "college" ? (
                    <Check className="h-4 w-4 text-[#16A34A]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="crayon-card flex items-center justify-between gap-3 rounded-xl p-4">
                <a
                  href={`tel:${profileData.contact.phone}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#141414] bg-[#B5E5CF] text-[#141414]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Phone
                    </p>
                    <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                      {profileData.contact.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyText("phone", profileData.contact.phone)}
                  aria-label="Copy phone number"
                  className="crayon-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-primary)] text-[var(--text-primary)] cursor-pointer"
                >
                  {copiedKey === "phone" ? (
                    <Check className="h-4 w-4 text-[#16A34A]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Social cards */}
              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <a
                  href={profileData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crayon-card flex items-center gap-3 rounded-xl p-4"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141414] bg-[#FF5D9E] text-white">
                    <GithubIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">GitHub</p>
                    <p className="text-xs font-bold text-[var(--text-primary)]">@mksinha01</p>
                  </div>
                </a>
                <a
                  href={profileData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crayon-card flex items-center gap-3 rounded-xl p-4"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#141414] bg-[#F6C846] text-[#141414]">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      LinkedIn
                    </p>
                    <p className="text-xs font-bold text-[var(--text-primary)]">mksinnha</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right validated form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="crayon-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-bold text-[var(--text-primary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter / Founder / Professor"
                    className="w-full rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  {errors.name && <p className="mt-1.5 text-xs font-medium text-[#E11D48]">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-bold text-[var(--text-primary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@organization.com"
                    className="w-full rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  {errors.email && <p className="mt-1.5 text-xs font-medium text-[#E11D48]">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-bold text-[var(--text-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="AI Engineering Internship / Research Collaboration / Project Inquiry"
                  className="w-full rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-[#E11D48]">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-bold text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about your role, AI research topic, or project..."
                  className="w-full resize-y rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#E11D48]">{errors.message}</p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="crayon-btn inline-flex items-center gap-2.5 bg-[#141414] pr-6 pl-2.5 py-2 font-mono text-xs font-bold tracking-wider text-white disabled:opacity-60 cursor-pointer"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center bg-[#2563EB] text-white">
                    <Send className="h-3.5 w-3.5" />
                  </span>
                  {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
                </button>

                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {process.env.NEXT_PUBLIC_CONTACT_ENDPOINT
                    ? "Connected to form endpoint"
                    : "Uses default mailto fallback"}
                </span>
              </div>

              {status === "sent" && (
                <p className="mt-4 rounded-lg border border-[#141414] bg-[#B5E5CF] px-4 py-3 text-xs font-semibold text-[#141414]">
                  Message delivered successfully. Thank you for reaching out!
                </p>
              )}
              {status === "mailto" && (
                <p className="mt-4 rounded-lg border border-[#141414] bg-[#F6C846] px-4 py-3 text-xs font-semibold text-[#141414]">
                  Your email client opened with a prefilled message to{" "}
                  <span className="font-mono underline">{profileData.contact.email}</span>.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
