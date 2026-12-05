"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { DOMAINS, type DomainItem } from "@/data/abhigyanData";
import { IconMap } from "@/components/ui/IconMap";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface DomainsSectionProps {
  onEnquireInterest: (interestLabel: string) => void;
}

export function DomainsSection({ onEnquireInterest }: DomainsSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>("all");

  const visibleDomains =
    selectedDomain === "all"
      ? DOMAINS
      : DOMAINS.filter((d) => d.id === selectedDomain);

  const handleDomainEnquire = (domain: DomainItem) => {
    const map: Record<string, string> = {
      bfsi: "Domain: BFSI – Banking & Financial Services",
      insurance: "Domain: Insurance – Life, General & Health",
      leadership: "Domain: Leadership Development",
      "outbound-training": "Domain: Outbound Training",
    };
    onEnquireInterest(map[domain.id] ?? domain.name);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="industries"
      className="border-y border-[#D8E7F8] bg-[#F4F8FE] py-18 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Industry & Practice Focus"
            titlePrimary="Domain-Specific"
            titleAccent="Expertise"
            description="Tailored capability-building modules crafted around the regulatory realities, customer conversations, and leadership demands of specific industries and formats."
          />

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter industry domains"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === "all"}
              onClick={() => setSelectedDomain("all")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                selectedDomain === "all"
                  ? "bg-[#2469B5] text-white shadow-xs"
                  : "border border-[#D6E4F5] bg-white text-slate-700 hover:bg-[#E5F1FF] hover:text-[#2469B5]"
              }`}
            >
              All 4 Domains
            </button>
            {DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={selectedDomain === domain.id}
                onClick={() => setSelectedDomain(domain.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedDomain === domain.id
                    ? "bg-[#2469B5] text-white shadow-xs"
                    : "border border-[#D6E4F5] bg-white text-slate-700 hover:bg-[#E5F1FF] hover:text-[#2469B5]"
                }`}
              >
                {domain.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {visibleDomains.map((domain) => (
            <Reveal
              key={domain.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D4E3F5] bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                {/* Editorial Card Top Bar */}
                <div className="border-b border-slate-100 bg-gradient-to-r from-[#F7FAFF] to-white px-6 py-6 sm:px-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5F1FF] text-[#F09A35]">
                        <IconMap name={domain.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D88420]">
                          Domain {domain.number} · {domain.category}
                        </span>
                        <h3 className="mt-0.5 font-display text-xl font-extrabold text-[#2469B5]">
                          {domain.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm italic text-slate-500">
                    {domain.tagline}
                  </p>

                  <div className="mt-4 flex items-center gap-2.5">
                    <span
                      className="h-4 w-[3px] shrink-0 rounded-full bg-[#F09A35]"
                      aria-hidden="true"
                    />
                    <p className="font-display text-sm font-bold text-[#0F2744] sm:text-base">
                      {domain.leadStatement}
                    </p>
                  </div>
                </div>

                {/* Three Programmes with Uniform Metadata Layout */}
                <div className="divide-y divide-slate-100 px-6 sm:px-7">
                  {domain.programmes.map((prog) => (
                    <div key={prog.number} className="py-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-xs font-extrabold text-[#F09A35]">
                          {prog.number}
                        </span>
                        <h4 className="font-display text-base font-bold text-[#2469B5]">
                          {prog.name}
                        </h4>
                      </div>
                      <p className="mt-1 pl-6 text-sm leading-relaxed text-slate-600">
                        {prog.description}
                      </p>
                      <div className="mt-2 pl-6">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#D88420]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {prog.format} · {prog.duration}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcomes + Action Footer */}
              <div className="border-t border-slate-100 bg-[#FAFBFD] px-6 py-5 sm:px-7">
                <div className="flex flex-wrap gap-2">
                  {domain.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE8F6] bg-white px-3 py-1.5 text-xs font-semibold text-[#1A4E8A]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#F09A35]"
                        aria-hidden="true"
                      />
                      {outcome}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleDomainEnquire(domain)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2469B5] transition-colors hover:text-[#1A4E8A]"
                  >
                    <span>Design a {domain.name} Programme</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#F09A35]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
