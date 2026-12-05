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
      className="relative overflow-hidden border-b border-[#D8E7F8] bg-gradient-to-b from-[#F4F9FF] via-[#EBF4FF] to-[#E5F1FF]"
    >
      {/* Subtle geometric structural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(#2469B5 0.65px, transparent 0.65px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Core Typography & Actions */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D88420]">
              Learning &amp; Leadership · Seven Signature Pillars of Impact
            </p>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#2469B5] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Transforming{" "}
              <span className="block">Knowledge into</span>
              <span className="block text-[#F09A35]">Performance.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              We partner with organisations to build capable, confident and
              future-ready teams through purposeful learning and leadership
              development.
            </p>

            {/* Brand Identifier matching PDF Page 1 */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-[#CBE0F7] bg-white/85 px-4 py-2.5 shadow-xs">
              <span
                className="h-5 w-[3px] rounded-full bg-[#F09A35]"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-slate-700">
                Corporate Training Initiative by{" "}
                <strong className="font-semibold text-[#F09A35]">
                  MeraPath Limited
                </strong>
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#framework"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#2469B5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1A4E8A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] focus-visible:ring-offset-2 sm:text-base"
              >
                <Compass className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
                <span>Explore Our Framework</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#2469B5]/30 bg-white px-6 py-3.5 text-sm font-semibold text-[#2469B5] shadow-xs transition-all hover:border-[#2469B5] hover:bg-[#F4F9FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] focus-visible:ring-offset-2 sm:text-base"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Mountain Climbing Leadership Visual from PDF Page 1 */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
            animate={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-[#CBE0F7] bg-white/70 p-2 shadow-lg shadow-[#2469B5]/10">
              <div className="relative aspect-[1124/792] w-full overflow-hidden rounded-2xl bg-[#E5F1FF]">
                <Image
                  src="/images/hero-summit.png"
                  alt="Team ascending a mountain summit together, symbolising leadership, collaboration, and shared achievement"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Subtle floating caption bar */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/95 px-4 py-2.5 text-xs text-slate-600">
                <span className="font-semibold text-[#2469B5]">
                  Experience-Led Capability Building
                </span>
                <span className="font-medium text-slate-500">
                  Simulations · Labs · Challenges · Drills
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Pillar Strip matching Page 1 footer line */}
        <div className="mt-12 border-t border-[#C9DDF4] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2469B5]">
              Seven Pillars of Impact
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              {PILLARS.map((pillar, index) => (
                <div key={pillar.id} className="flex items-center gap-3">
                  <a
                    href={`#pillar-${pillar.id}`}
                    onClick={(e) => {
                      if (onSelectPillar) {
                        e.preventDefault();
                        onSelectPillar(pillar.id);
                      }
                    }}
                    className="text-xs font-semibold tracking-[0.14em] text-slate-700 transition-colors hover:text-[#2469B5]"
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
