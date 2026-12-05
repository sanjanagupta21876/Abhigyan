"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Copy,
  Globe,
  Loader2,
  Mail,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { CONTACT_AREA_OPTIONS, SITE_CONFIG } from "@/data/abhigyanData";
import { AbhigyanLogo } from "@/components/ui/AbhigyanLogo";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ContactSectionProps {
  areaOfInterest: string;
  onChangeAreaOfInterest: (interest: string) => void;
}

interface FormValues {
  fullName: string;
  organisation: string;
  workEmail: string;
  phone: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  organisation?: string;
  workEmail?: string;
  phone?: string;
  message?: string;
}

const HIGHLIGHTS = [
  { title: "Learn", subtitle: "with Purpose" },
  { title: "Lead", subtitle: "with Confidence" },
  { title: "Grow", subtitle: "with Impact" },
];

export function ContactSection({
  areaOfInterest,
  onChangeAreaOfInterest,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    organisation: "",
    workEmail: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">(
    "idle"
  );
  const [copied, setCopied] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!data.organisation.trim() || data.organisation.trim().length < 2) {
      next.organisation = "Please enter your organisation name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.workEmail.trim())) {
      next.workEmail = "Please enter a valid work email address.";
    }
    if (data.phone.trim()) {
      const digits = data.phone.replace(/[^\d+]/g, "");
      if (digits.length < 7 || digits.length > 16) {
        next.phone = "Please enter a valid phone number.";
      }
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      next.message =
        "Please share a brief overview of your learning challenge or goals (at least 15 characters).";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setTimeout(() => {
      setStatus("submitted");
    }, 450);
  };

  const formattedBrief = [
    `ABHIGYAN Corporate Training Enquiry`,
    `Name: ${values.fullName}`,
    `Organisation: ${values.organisation}`,
    `Work Email: ${values.workEmail}`,
    `Phone: ${values.phone || "Not provided"}`,
    `Area of Interest: ${areaOfInterest}`,
    `Message: ${values.message}`,
  ].join("\n");

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleReset = () => {
    setValues({
      fullName: "",
      organisation: "",
      workEmail: "",
      phone: "",
      message: "",
    });
    onChangeAreaOfInterest(CONTACT_AREA_OPTIONS[0]);
    setErrors({});
    setCopied(false);
    setStatus("idle");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#D8E7F8] bg-gradient-to-b from-[#2469B5] via-[#2469B5] to-[#1A4E8A]"
    >
      {/* Top Corporate Blue Header Band (matching PDF Page 12) */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Closing Message, Highlights, Integrated Summit Horizon & Contact Info */}
          <div className="min-w-0 lg:col-span-5 text-white">
            <Reveal>
              <AbhigyanLogo variant="light" />

              <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Let&apos;s Build{" "}
                <span className="text-[#F09A35]">What&apos;s Next.</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#E5F1FF]">
                Tell us the challenge. We will design the learning journey that
                turns knowledge into performance for your people, your leaders
                and your teams.
              </p>

              {/* Learn / Lead / Grow */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-y border-white/20 py-5 sm:grid-cols-3 sm:gap-3">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="border-l-2 border-[#F09A35] pl-3"
                  >
                    <p className="font-display text-base font-bold text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#E5F1FF]/90">{item.subtitle}</p>
                  </div>
                ))}
              </div>

              {/* Unified Pale-Blue Summit Horizon + Contact Card (seamless blend, no clipart frame) */}
              <div className="mt-7 overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-b from-[#EDF5FF] via-[#E5F1FF] to-white text-slate-800 shadow-xl">
                <div
                  className="relative aspect-[904/460] w-full overflow-hidden"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 68%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 68%, transparent 100%)",
                  }}
                >
                  <Image
                    src="/images/closing-summit.png"
                    alt="Leaders holding a summit flag together against a bright horizon"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2469B5]">
                    <span
                      className="h-[2px] w-5 rounded-full bg-[#F09A35]"
                      aria-hidden="true"
                    />
                    <span>Get in Touch</span>
                  </div>

                  <dl className="mt-3 divide-y divide-slate-200/80 text-sm">
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Mail className="h-3.5 w-3.5 text-[#F09A35]" aria-hidden="true" />
                        Email
                      </dt>
                      <dd className="font-semibold text-[#2469B5]">
                        {SITE_CONFIG.contactEmail ? (
                          <a
                            href={`mailto:${SITE_CONFIG.contactEmail}`}
                            className="hover:underline"
                          >
                            {SITE_CONFIG.contactEmail}
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-slate-500">
                            {SITE_CONFIG.contactPlaceholders.email}
                          </span>
                        )}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Phone className="h-3.5 w-3.5 text-[#F09A35]" aria-hidden="true" />
                        Phone
                      </dt>
                      <dd className="font-semibold text-[#2469B5]">
                        {SITE_CONFIG.contactPhone ? (
                          <a
                            href={`tel:${SITE_CONFIG.contactPhone}`}
                            className="hover:underline"
                          >
                            {SITE_CONFIG.contactPhone}
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-slate-500">
                            {SITE_CONFIG.contactPlaceholders.phone}
                          </span>
                        )}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Globe className="h-3.5 w-3.5 text-[#F09A35]" aria-hidden="true" />
                        Web
                      </dt>
                      <dd className="font-semibold text-[#2469B5]">
                        {SITE_CONFIG.contactWebsite ? (
                          <a
                            href={SITE_CONFIG.contactWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {SITE_CONFIG.contactWebsite}
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-slate-500">
                            {SITE_CONFIG.contactPlaceholders.website}
                          </span>
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Corporate Enquiry Form */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-[#DCE8F6] bg-white p-6 shadow-xl sm:p-8 lg:p-10">
                <div className="border-b border-slate-100 pb-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D88420]">
                    Start a Conversation
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#2469B5]">
                    Request a Tailored Learning Proposal
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Share your team size, business context, and target pillar or
                    domain.
                  </p>
                </div>

                {status === "submitted" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-2xl border border-[#CBE0F7] bg-[#F4F8FE] p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#2469B5]"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-display text-lg font-bold text-[#2469B5]">
                          Enquiry Validated &amp; Prepared
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          Thank you,{" "}
                          <strong className="font-semibold">
                            {values.fullName}
                          </strong>{" "}
                          ({values.organisation}). Your enquiry for{" "}
                          <strong className="font-semibold">
                            {areaOfInterest}
                          </strong>{" "}
                          has been validated.
                        </p>
                        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                          Note: No live email transport is configured on this
                          static deployment yet. Please configure{" "}
                          <code className="font-mono">SITE_CONFIG</code> or an
                          API endpoint to enable automated email delivery.
                        </p>
                      </div>
                    </div>

                    <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 font-mono text-xs text-slate-700">
                      {formattedBrief}
                    </pre>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#2469B5] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1A4E8A]"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {copied ? "Copied Enquiry Brief" : "Copy Enquiry Brief"}
                        </span>
                      </button>

                      {SITE_CONFIG.contactEmail && (
                        <a
                          href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                            `ABHIGYAN Enquiry – ${values.organisation}`
                          )}&body=${encodeURIComponent(formattedBrief)}`}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#2469B5] px-4 py-2.5 text-xs font-semibold text-[#2469B5] transition-colors hover:bg-[#E5F1FF]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        Prepare Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Full Name <span className="text-[#D88420]">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          required
                          value={values.fullName}
                          onChange={(e) => {
                            setValues({ ...values, fullName: e.target.value });
                            if (errors.fullName)
                              setErrors({ ...errors, fullName: undefined });
                          }}
                          placeholder="e.g. Ananya Sharma"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? "error-fullName" : undefined
                          }
                          className={`mt-1.5 w-full rounded-xl border bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.fullName
                              ? "border-red-400 focus:ring-red-200"
                              : "border-slate-200 focus:border-[#2469B5] focus:ring-[#E5F1FF]"
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="error-fullName"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-organisation"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Organisation <span className="text-[#D88420]">*</span>
                        </label>
                        <input
                          id="contact-organisation"
                          name="organisation"
                          type="text"
                          required
                          value={values.organisation}
                          onChange={(e) => {
                            setValues({
                              ...values,
                              organisation: e.target.value,
                            });
                            if (errors.organisation)
                              setErrors({ ...errors, organisation: undefined });
                          }}
                          placeholder="e.g. Horizon Financial Ltd."
                          aria-invalid={Boolean(errors.organisation)}
                          aria-describedby={
                            errors.organisation
                              ? "error-organisation"
                              : undefined
                          }
                          className={`mt-1.5 w-full rounded-xl border bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.organisation
                              ? "border-red-400 focus:ring-red-200"
                              : "border-slate-200 focus:border-[#2469B5] focus:ring-[#E5F1FF]"
                          }`}
                        />
                        {errors.organisation && (
                          <p
                            id="error-organisation"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {errors.organisation}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-workEmail"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Work Email <span className="text-[#D88420]">*</span>
                        </label>
                        <input
                          id="contact-workEmail"
                          name="workEmail"
                          type="email"
                          required
                          value={values.workEmail}
                          onChange={(e) => {
                            setValues({ ...values, workEmail: e.target.value });
                            if (errors.workEmail)
                              setErrors({ ...errors, workEmail: undefined });
                          }}
                          placeholder="name@company.com"
                          aria-invalid={Boolean(errors.workEmail)}
                          aria-describedby={
                            errors.workEmail ? "error-workEmail" : undefined
                          }
                          className={`mt-1.5 w-full rounded-xl border bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.workEmail
                              ? "border-red-400 focus:ring-red-200"
                              : "border-slate-200 focus:border-[#2469B5] focus:ring-[#E5F1FF]"
                          }`}
                        />
                        {errors.workEmail && (
                          <p
                            id="error-workEmail"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {errors.workEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) => {
                            setValues({ ...values, phone: e.target.value });
                            if (errors.phone)
                              setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="+91 98XXX XXXXX"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "error-phone" : undefined
                          }
                          className={`mt-1.5 w-full rounded-xl border bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? "border-red-400 focus:ring-red-200"
                              : "border-slate-200 focus:border-[#2469B5] focus:ring-[#E5F1FF]"
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="error-phone"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-area"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Area of Interest
                      </label>
                      <select
                        id="contact-area"
                        name="areaOfInterest"
                        value={areaOfInterest}
                        onChange={(e) => onChangeAreaOfInterest(e.target.value)}
                        className="mt-1.5 w-full min-w-0 max-w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 focus:border-[#2469B5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E5F1FF]"
                      >
                        {CONTACT_AREA_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Message <span className="text-[#D88420]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={values.message}
                        onChange={(e) => {
                          setValues({ ...values, message: e.target.value });
                          if (errors.message)
                            setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Describe your team profile, business challenge, preferred format, or target outcomes..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "error-message" : undefined
                        }
                        className={`mt-1.5 w-full rounded-xl border bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.message
                            ? "border-red-400 focus:ring-red-200"
                            : "border-slate-200 focus:border-[#2469B5] focus:ring-[#E5F1FF]"
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="error-message"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#2469B5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1A4E8A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-75 sm:text-base"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Validating Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <Send
                              className="h-4 w-4 text-[#F09A35]"
                              aria-hidden="true"
                            />
                            <span>Submit Enquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
