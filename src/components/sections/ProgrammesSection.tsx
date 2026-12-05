"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Layers, X } from "lucide-react";
import { PILLARS, type PillarItem, type TrainingProgramme } from "@/data/abhigyanData";
import { IconMap } from "@/components/ui/IconMap";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProgrammesSectionProps {
  highlightedPillarId?: string | null;
  selectedPillarFilter: string | null;
  onChangeFilter: (pillarId: string | null) => void;
  onEnquireInterest: (interestLabel: string) => void;
}

export function ProgrammesSection({
  highlightedPillarId,
  selectedPillarFilter,
  onChangeFilter,
  onEnquireInterest,
}: ProgrammesSectionProps) {
  const [activeProgramme, setActiveProgramme] = useState<{
    pillar: PillarItem;
    programme: TrainingProgramme;
  } | null>(null);

  const visiblePillars = selectedPillarFilter
    ? PILLARS.filter((p) => p.id === selectedPillarFilter)
    : PILLARS;

  const handleEnquire = (pillar: PillarItem, programme?: TrainingProgramme) => {
    const interest = `${pillar.number} · ${pillar.name} (${pillar.category})`;
    onEnquireInterest(interest);
    setActiveProgramme(null);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    void programme;
  };

  return (
    <section id="programmes" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Training Programmes"
            titlePrimary="Seven Pillars."
            titleAccent="Focused Interventions."
            description="Every pillar comprises three structured, practical learning programmes designed to work as standalone interventions or as a complete organisational journey."
          />

          {/* Quick-filter / View toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeFilter(null)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] ${
                selectedPillarFilter === null
                  ? "bg-[#2469B5] text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-[#E5F1FF] hover:text-[#2469B5]"
              }`}
            >
              All 7 Pillars
            </button>
            {PILLARS.map((pillar) => {
              const active = selectedPillarFilter === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() =>
                    onChangeFilter(active ? null : pillar.id)
                  }
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] ${
                    active
                      ? "bg-[#2469B5] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#2469B5]/40 hover:bg-[#F4F8FE] hover:text-[#2469B5]"
                  }`}
                >
                  {pillar.number} {pillar.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Section for Every Pillar */}
        <div className="mt-14 space-y-16">
          {visiblePillars.map((pillar) => {
            const isHighlighted = highlightedPillarId === pillar.id;
            return (
            <article
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className={`scroll-mt-24 rounded-3xl border bg-[#FAFBFD] p-5 transition-shadow sm:p-8 ${
                isHighlighted
                  ? "border-[#2469B5]/60 ring-2 ring-[#2469B5]/15 shadow-md"
                  : "border-[#DCE8F6]"
              }`}
            >
              {/* Booklet-style Pale Blue Pillar Header Banner */}
              <Reveal>
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#C9DDF4] border-b-2 border-b-[#F09A35] bg-[#E5F1FF] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9DDF4] bg-white text-[#F09A35] shadow-xs">
                      <IconMap name={pillar.icon} className="h-5 w-5" />
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-extrabold text-[#F09A35] sm:text-3xl">
                        {pillar.number}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-extrabold tracking-tight text-[#2469B5] sm:text-2xl">
                          {pillar.name}
                        </h3>
                        <p className="text-sm font-semibold text-[#D88420]">
                          {pillar.category}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="max-w-xs text-sm italic font-medium text-slate-700 sm:text-right">
                    {pillar.tagline}
                  </p>
                </div>
              </Reveal>

              {/* Lead Statement */}
              <div className="mt-6 flex items-center gap-3 pl-1">
                <span
                  className="h-6 w-[3px] shrink-0 rounded-full bg-[#F09A35]"
                  aria-hidden="true"
                />
                <p className="font-display text-lg font-bold text-[#1A4E8A] sm:text-xl">
                  {pillar.leadStatement}
                </p>
              </div>

              {/* Three Programme Cards */}
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {pillar.programmes.map((prog) => (
                  <button
                    key={prog.number}
                    type="button"
                    onClick={() => setActiveProgramme({ pillar, programme: prog })}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE8F6] border-t-[3px] border-t-[#F09A35] bg-white p-6 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2469B5]/50 hover:border-t-[#F09A35] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-2xl font-extrabold text-[#1E293B]">
                          {prog.number}
                        </span>
                        <span className="rounded-full bg-[#F4F8FE] px-2.5 py-1 text-[11px] font-semibold text-[#2469B5] opacity-80 transition-opacity group-hover:opacity-100">
                          Details
                        </span>
                      </div>
                      <h4 className="mt-3 font-display text-lg font-bold leading-snug text-[#2469B5] group-hover:text-[#1A4E8A]">
                        {prog.name}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {prog.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-[#D88420]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {prog.format} · {prog.duration}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#2469B5] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>

              {/* Expected Outcomes Row */}
              <div className="mt-6 flex flex-col gap-3 border-t border-slate-200/80 pt-5 lg:flex-row lg:items-center">
                <span className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-[#2469B5]">
                  Outcomes
                </span>
                <div className="grid flex-1 gap-3 sm:grid-cols-3">
                  {pillar.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="flex items-center gap-2.5 rounded-xl border border-[#DCE8F6] bg-[#F0F6FE] px-4 py-3 text-xs font-semibold text-[#1A4E8A] sm:text-sm"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#F09A35]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Programme Detail Modal */}
      <AnimatePresence>
        {activeProgramme && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
            onClick={() => setActiveProgramme(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="programme-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border border-[#D8E7F8] bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProgramme(null)}
                aria-label="Close programme details"
                className="absolute top-5 right-5 rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F1FF] px-3 py-1 text-xs font-bold text-[#2469B5]">
                <span>
                  Pillar {activeProgramme.pillar.number} ·{" "}
                  {activeProgramme.pillar.name}
                </span>
                <span className="text-[#F09A35]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#D88420]">
                  {activeProgramme.pillar.category}
                </span>
              </div>

              <h4
                id="programme-modal-title"
                className="mt-4 font-display text-2xl font-bold text-[#2469B5]"
              >
                {activeProgramme.programme.name}
              </h4>

              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {activeProgramme.programme.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#DCE8F6] bg-[#F4F8FE] p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Layers className="h-3.5 w-3.5 text-[#F09A35]" aria-hidden="true" />
                    <span>Delivery Format</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#1E293B]">
                    {activeProgramme.programme.format}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DCE8F6] bg-[#F4F8FE] p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-[#F09A35]" aria-hidden="true" />
                    <span>Typical Duration</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#1E293B]">
                    {activeProgramme.programme.duration}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2469B5]">
                  Expected Pillar Outcomes
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activeProgramme.pillar.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#F09A35]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveProgramme(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleEnquire(
                      activeProgramme.pillar,
                      activeProgramme.programme
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2469B5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1A4E8A]"
                >
                  <span>Enquire About This Programme</span>
                  <ArrowRight className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
