"use client";

import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PILLARS } from "@/data/abhigyanData";

interface HeroSectionProps {
  onSelectPillar?: (pillarId: string) => void;
}

export function HeroSection({ onSelectPillar }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#D6E6F8] bg-gradient-to-br from-[#F8FBFF] via-[#EEF5FF] to-[#E5F1FF]"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-[#F09A35]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16 lg:pb-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Core Typography & Actions */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D88420] sm:text-xs">
              <span
                className="h-[2px] w-6 rounded-full bg-[#F09A35]"
                aria-hidden="true"
              />
              <span>Learning &amp; Leadership · Seven Pillars of Impact</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#2469B5] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
              Transforming{" "}
              <span className="block">Knowledge into</span>
              <span className="block text-[#F09A35]">Performance.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              We partner with organisations to build capable, confident and
              future-ready teams through purposeful learning and leadership
              development.
            </p>

            {/* Brand Identifier */}
            <div className="mt-5 flex items-center gap-3 text-sm text-slate-700">
              <span
                className="h-5 w-[3px] shrink-0 rounded-full bg-[#F09A35]"
                aria-hidden="true"
              />
              <span>
                Corporate Training Initiative by{" "}
                <strong className="font-semibold text-[#2469B5]">
                  MeraPath Limited
                </strong>
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#framework"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#2469B5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1A4E8A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] focus-visible:ring-offset-2 sm:text-base"
              >
                <Compass className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
                <span>Explore Our Framework</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#2469B5]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#2469B5] shadow-xs transition-all hover:border-[#2469B5] hover:bg-[#F4F9FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] focus-visible:ring-offset-2 sm:text-base"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Seamless Edge-Blended Summit Visual */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
            animate={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-2xl">
              <div
                className="relative aspect-[1124/760] w-full overflow-hidden"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 88% 84% at 52% 50%, black 58%, transparent 97%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 88% 84% at 52% 50%, black 58%, transparent 97%)",
                }}
              >
                <Image
                  src="/images/hero-summit.png"
                  alt="Team ascending a mountain summit together, symbolising leadership, collaboration, and shared achievement"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Executive Overview & Quick-Jump Pillar Bar */}
        <div className="mt-8 rounded-2xl border border-[#CBE0F7] bg-white/90 px-5 py-4 shadow-xs backdrop-blur-xs sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-semibold text-[#2469B5]">
              <span>7 Integrated Pillars</span>
              <span className="text-slate-300" aria-hidden="true">
                |
              </span>
              <span>21 Applied Programmes</span>
              <span className="text-slate-300" aria-hidden="true">
                |
              </span>
              <span>Simulations · Labs · Challenges · Drills</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              {PILLARS.map((pillar, index) => (
                <div key={pillar.id} className="flex items-center gap-2.5">
                  <a
                    href={`#pillar-${pillar.id}`}
                    onClick={(e) => {
                      if (onSelectPillar) {
                        e.preventDefault();
                        onSelectPillar(pillar.id);
                      }
                    }}
                    className="text-[11px] font-bold tracking-[0.12em] text-slate-600 transition-colors hover:text-[#2469B5]"
                  >
                    {pillar.name}
                  </a>
                  {index < PILLARS.length - 1 && (
                    <span className="text-[#F09A35]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
