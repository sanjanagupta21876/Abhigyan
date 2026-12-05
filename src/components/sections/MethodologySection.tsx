"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  EXPERIENTIAL_CYCLE,
  METHODOLOGY_STEPS,
} from "@/data/abhigyanData";
import { IconMap } from "@/components/ui/IconMap";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MethodologySection() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <section id="methodology" className="bg-white py-18 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Delivery Methodology"
          titlePrimary="From Understanding to"
          titleAccent="Measurable Impact."
          description="A structured four-stage consulting and delivery approach paired with an experiential cycle that ensures learning translates directly into workplace performance."
        />

        {/* Four-Step Process Grid */}
        <StaggerGrid className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 right-12 left-12 hidden h-[2px] bg-gradient-to-r from-[#E5F1FF] via-[#F09A35]/45 to-[#E5F1FF] lg:block"
          />

          {METHODOLOGY_STEPS.map((step) => (
            <StaggerItem key={step.number}>
              <div className="relative flex h-full flex-col rounded-2xl border border-[#DCE8F6] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#2469B5]/40 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F09A35] bg-white text-[#2469B5] shadow-xs">
                    <IconMap name={step.icon} className="h-5 w-5" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-slate-200">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#2469B5]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Animated Horizontal Experiential Cycle */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-3xl border border-[#CBE0F7] bg-[#F4F8FE] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2469B5]">
                Every Activity Follows Our Experiential Cycle
              </p>
              <p className="text-xs font-medium text-slate-600">
                Click any stage to inspect its role in the learning loop
              </p>
            </div>

            <div className="mt-6 flex flex-col items-stretch justify-between gap-2.5 lg:flex-row lg:items-center">
              {EXPERIENTIAL_CYCLE.map((stage, index) => {
                const isActive = activeStageIndex === index;
                return (
                  <div
                    key={stage.label}
                    className="flex flex-1 flex-col items-center gap-2.5 lg:flex-row"
                  >
                    <motion.button
                      type="button"
                      onClick={() => setActiveStageIndex(index)}
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                      className={`w-full flex-1 rounded-2xl px-4 py-3.5 text-center font-display text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] sm:text-base ${
                        isActive
                          ? "bg-[#2469B5] text-white shadow-md ring-2 ring-[#F09A35]"
                          : "border border-[#CBE0F7] bg-white text-[#1E293B] shadow-2xs hover:border-[#2469B5] hover:text-[#2469B5]"
                      }`}
                    >
                      <span
                        className={`mr-1.5 text-xs ${
                          isActive ? "text-[#F09A35]" : "text-[#D88420]"
                        }`}
                      >
                        0{index + 1}.
                      </span>
                      {stage.label}
                    </motion.button>

                    {index < EXPERIENTIAL_CYCLE.length - 1 && (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 rotate-90 text-[#F09A35] lg:rotate-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Cycle Stage Explanation */}
            <div className="mt-6 rounded-2xl border border-[#CBE0F7] bg-white px-5 py-4 shadow-2xs">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-[#FFF2E0] px-3 py-1 text-xs font-bold text-[#D88420]">
                  Stage 0{activeStageIndex + 1} ·{" "}
                  {EXPERIENTIAL_CYCLE[activeStageIndex].label}
                </span>
                <p className="text-sm font-medium text-slate-700">
                  {EXPERIENTIAL_CYCLE[activeStageIndex].description}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
