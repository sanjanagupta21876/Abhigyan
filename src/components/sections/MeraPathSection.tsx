"use client";

import Image from "next/image";
import { Award, Building2, CheckCircle2 } from "lucide-react";
import { MERAPATH_INFO } from "@/data/abhigyanData";
import {
  AnimatedCounter,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function MeraPathSection() {
  return (
    <section id="merapath" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: MeraPath Identity & Role */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7490]">
                <span
                  className="h-[2px] w-6 rounded-full bg-[#F09A35]"
                  aria-hidden="true"
                />
                <span>{MERAPATH_INFO.eyebrow}</span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2744] sm:text-4xl lg:text-[2.65rem]">
                {MERAPATH_INFO.heading}
              </h2>

              <p className="mt-5 text-lg font-semibold leading-relaxed text-[#0E7490] sm:text-xl">
                {MERAPATH_INFO.leadStatement}
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {MERAPATH_INFO.description}
              </p>
            </Reveal>
          </div>

          {/* Right Column: Distinct MeraPath Parent Org Card & Flagship Initiatives */}
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#0E7490] bg-slate-50/80 p-6 shadow-xs sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <Image
                    src="/images/brand/merapath-logo.png"
                    alt="MeraPath Limited logo"
                    width={190}
                    height={44}
                    className="h-9 w-auto"
                  />
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0369A1]">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Parent Organisation
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0F2744]">
                    <span
                      className="h-[2px] w-5 rounded-full bg-[#F09A35]"
                      aria-hidden="true"
                    />
                    <span>Flagship Initiatives Delivered</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {MERAPATH_INFO.initiatives.map((initiative) => (
                      <span
                        key={initiative}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2744] shadow-2xs sm:text-sm"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#0E7490]"
                          aria-hidden="true"
                        />
                        {initiative}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* MeraPath at a Glance: Animated Statistics Grid */}
        <Reveal delay={0.1} className="mt-12">
          <div className="rounded-3xl border border-slate-200 bg-[#F1F6FA] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2744]">
                <span
                  className="h-[2px] w-6 rounded-full bg-[#F09A35]"
                  aria-hidden="true"
                />
                <span>MeraPath at a Glance</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7490]">
                <Award className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
                Two Decades of Institutional Credibility
              </span>
            </div>

            <StaggerGrid className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
              {MERAPATH_INFO.stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="flex h-full flex-col justify-between bg-white/95 p-6 transition-colors hover:bg-white">
                    <div className="font-display text-3xl font-extrabold tracking-tight text-[#F09A35] sm:text-4xl">
                      {stat.isTextOnly ? (
                        <span>{stat.displayText}</span>
                      ) : (
                        <AnimatedCounter
                          value={stat.value}
                          suffix={stat.suffix}
                          prefix={stat.prefix}
                          formatLocale={stat.value >= 1000 && stat.value !== 2004}
                        />
                      )}
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-bold text-[#0F2744]">
                        {stat.label}
                      </p>
                      {stat.sublabel && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          {stat.sublabel}
                        </p>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </Reveal>

        {/* Bridge Note Connecting MeraPath Limited & ABHIGYAN */}
        <Reveal delay={0.14} className="mt-8">
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-[#DCE8F6] border-l-4 border-l-[#F09A35] bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-7">
            <div className="shrink-0">
              <Image
                src="/images/brand/abhigyan-logo-horizontal.png"
                alt="ABHIGYAN – Learning & Leadership"
                width={200}
                height={45}
                className="h-9 w-auto"
              />
            </div>
            <div
              className="hidden h-10 w-px bg-slate-200 sm:block"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {MERAPATH_INFO.bridgeNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
