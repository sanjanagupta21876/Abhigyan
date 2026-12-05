"use client";

import { ArrowRight } from "lucide-react";
import { PILLARS } from "@/data/abhigyanData";
import { AbhigyanLogo } from "@/components/ui/AbhigyanLogo";
import { IconMap } from "@/components/ui/IconMap";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FrameworkPillarsSectionProps {
  activePillarId: string | null;
  onSelectPillar: (pillarId: string) => void;
}

export function FrameworkPillarsSection({
  activePillarId,
  onSelectPillar,
}: FrameworkPillarsSectionProps) {
  return (
    <section
      id="framework"
      className="border-y border-[#D8E7F8] bg-[#F4F8FE] py-18 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The ABHIGYAN Framework"
          titlePrimary="One Framework."
          titleAccent="Seven Pillars of Impact."
          description="An integrated organisational development framework: set direction, encourage innovation, implement ideas, create cohesive teams, develop people, strengthen leadership and build digital awareness."
        />

        <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const isHighlighted = activePillarId === pillar.id;
            return (
              <StaggerItem key={pillar.id}>
                <button
                  type="button"
                  onClick={() => onSelectPillar(pillar.id)}
                  aria-label={`Learn more about Pillar ${pillar.number} ${pillar.name} – ${pillar.category}`}
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] ${
                    isHighlighted
                      ? "border-[#2469B5] ring-2 ring-[#2469B5]/20 shadow-md"
                      : "border-[#DCE8F6] hover:border-[#2469B5]/50 shadow-xs"
                  }`}
                >
                  {/* Subtle top indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] transition-colors ${
                      isHighlighted
                        ? "bg-[#F09A35]"
                        : "bg-transparent group-hover:bg-[#F09A35]"
                    }`}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F1FF] text-[#F09A35] transition-colors group-hover:bg-[#2469B5] group-hover:text-white">
                        <IconMap name={pillar.icon} className="h-5 w-5" />
                      </div>
                      <span className="font-display text-2xl font-extrabold tracking-tight text-slate-200 transition-colors group-hover:text-[#2469B5]/35">
                        {pillar.number}
                      </span>
                    </div>

                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D88420]">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#2469B5]">
                      {pillar.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-slate-700">
                      {pillar.category}
                    </p>

                    <p className="mt-3 text-sm italic leading-relaxed text-slate-600">
                      {pillar.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3.5">
                    <span className="text-xs font-medium text-slate-500">
                      {pillar.programmes.length} Programmes
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2469B5] transition-transform group-hover:translate-x-0.5">
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#F09A35]"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </StaggerItem>
            );
          })}

          {/* 8th Signature Card: Deep Corporate Blue Anchor */}
          <StaggerItem>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1A4E8A] bg-gradient-to-br from-[#2469B5] to-[#1A4E8A] p-6 text-white shadow-md">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#F09A35]"
              />
              <div>
                <AbhigyanLogo variant="light" size="sm" />
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F09A35]">
                  Integrated Framework
                </p>
                <h3 className="mt-1.5 font-display text-xl font-extrabold leading-snug text-white">
                  Seven pillars. One integrated journey.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E5F1FF]/90">
                  Learn with Purpose. Lead with Confidence. Grow with Impact.
                </p>
              </div>

              <div className="mt-6 border-t border-white/15 pt-3.5">
                <a
                  href="#programmes"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-[#F09A35]"
                >
                  <span>Explore All 21 Programmes</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#F09A35]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
