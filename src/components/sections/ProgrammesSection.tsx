"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Layers, X } from "lucide-react";
import {
  PILLARS,
  type PillarItem,
  type TrainingProgramme,
} from "@/data/abhigyanData";
import { IconMap } from "@/components/ui/IconMap";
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

  const handleEnquire = (pillar: PillarItem) => {
    const interest = `${pillar.number} · ${pillar.name} (${pillar.category})`;
    onEnquireInterest(interest);
    setActiveProgramme(null);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="programmes" className="bg-white py-18 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Training Programmes"
          titlePrimary="Seven Pillars."
          titleAccent="Focused Interventions."
          description="Every pillar comprises three structured, practical learning programmes designed to work as standalone interventions or as a complete organisational journey."
        />

        {/* Sticky Filter & Discovery Bar */}
        <div className="sticky top-[76px] z-30 -mx-4 mt-8 border-y border-slate-100 bg-white/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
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
                  onClick={() => onChangeFilter(active ? null : pillar.id)}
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

        {/* Sleek Architectural Bands for All 7 Pillars */}
        <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
          {visiblePillars.map((pillar) => {
            const isHighlighted = highlightedPillarId === pillar.id;
            return (
              <article
                key={pillar.id}
                id={`pillar-${pillar.id}`}
                className={`scroll-mt-36 py-10 transition-colors first:pt-8 last:pb-8 sm:py-12 ${
                  isHighlighted ? "bg-[#F7FAFF] -mx-4 px-4 rounded-2xl sm:-mx-6 sm:px-6" : ""
                }`}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left Column (4 cols): Pillar Identity, Lead Statement & Outcomes */}
                  <div className="min-w-0 lg:col-span-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5F1FF] text-[#F09A35]">
                        <IconMap name={pillar.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-sm font-extrabold text-[#F09A35]">
                            {pillar.number}
                          </span>
                          <h3 className="font-display text-xl font-extrabold tracking-tight text-[#2469B5]">
                            {pillar.name}
                          </h3>
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {pillar.category}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm italic text-slate-500">
                      {pillar.tagline}
                    </p>

                    <p className="mt-2 font-display text-base font-bold leading-snug text-[#0F2744]">
                      {pillar.leadStatement}
                    </p>

                    {/* Integrated Outcomes Checklist */}
                    <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#2469B5]">
                        Expected Outcomes
                      </span>
                      {pillar.outcomes.map((outcome) => (
                        <div
                          key={outcome}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F09A35]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (8 cols): 3 Scannable Training Programme Cards */}
                  <div className="grid min-w-0 gap-4 sm:grid-cols-3 lg:col-span-8">
                    {pillar.programmes.map((prog) => (
                      <button
                        key={prog.number}
                        type="button"
                        onClick={() =>
                          setActiveProgramme({ pillar, programme: prog })
                        }
                        className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2469B5]/50 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5]"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-display text-xs font-extrabold tracking-wider text-[#F09A35]">
                              PROGRAMME {prog.number}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-[#2469B5]"
                              aria-hidden="true"
                            />
                          </div>

                          <h4 className="mt-3 font-display text-base font-bold leading-snug text-[#2469B5] group-hover:text-[#1A4E8A]">
                            {prog.name}
                          </h4>

                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {prog.description}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-slate-100 pt-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D88420]">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {prog.format} · {prog.duration}
                            </span>
                          </span>
                        </div>
                      </button>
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
                  onClick={() => handleEnquire(activeProgramme.pillar)}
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
