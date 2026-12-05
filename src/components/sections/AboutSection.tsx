import {
  DELIVERY_MODES,
  POSITIONING,
  VALUES,
} from "@/data/abhigyanData";
import { IconMap } from "@/components/ui/IconMap";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Philosophy & Experience-led Approach */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About ABHIGYAN"
              titlePrimary="Learning. Leadership."
              titleAccent="Transformation."
            />

            <Reveal delay={0.08} className="mt-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4E4F7] bg-[#E5F1FF]/70 px-4 py-1.5 text-sm">
                <span className="font-bold tracking-wide text-[#2469B5]">
                  ABHIGYAN
                </span>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span className="italic text-slate-700">
                  special knowledge, insight and recognition
                </span>
              </div>

              <p className="mt-6 text-lg font-medium leading-relaxed text-[#1A4E8A]">
                At Abhigyan, we believe that true transformation begins with
                deeper understanding — and the courage to turn knowledge into
                action.
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We partner with organisations to build capable, confident and
                future-ready teams through purposeful learning and leadership
                development. Our work is practical by design: every programme is
                built from experiences —{" "}
                <strong className="font-semibold text-slate-800">
                  simulations, labs, challenges and drills
                </strong>{" "}
                — that people feel, reflect on and carry back to work.
              </p>

              {/* Practical Experience-led Method Highlights */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {DELIVERY_MODES.map((mode, idx) => (
                  <div
                    key={mode}
                    className="rounded-xl border border-[#DCE8F6] bg-[#F4F8FE] px-3.5 py-3 text-center transition-colors hover:border-[#2469B5]/40"
                  >
                    <span className="block text-[11px] font-semibold tracking-wider text-[#D88420]">
                      0{idx + 1}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#1E293B]">
                      {mode}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: Three Core Values */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2469B5]">
                <span
                  className="h-[2px] w-6 rounded-full bg-[#F09A35]"
                  aria-hidden="true"
                />
                <span>Our Values</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Three enduring principles that guide every learning intervention.
              </p>
            </Reveal>

            <StaggerGrid className="mt-5 grid gap-4 sm:grid-cols-3">
              {VALUES.map((val) => (
                <StaggerItem key={val.title}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE8F6] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#2469B5]/40 hover:shadow-md">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F1FF] text-[#F09A35] transition-colors group-hover:bg-[#2469B5] group-hover:text-white">
                        <IconMap name={val.icon} className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-[#2469B5]">
                        {val.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-600">
                        {val.subtitle}
                      </p>
                    </div>
                    <div
                      className="mt-5 h-0.5 w-8 rounded-full bg-[#F09A35]/70 transition-all group-hover:w-12"
                      aria-hidden="true"
                    />
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>

        {/* Positioning Grid: An integrated partner for organisational development */}
        <div className="mt-16 border-t border-slate-100 pt-14">
          <Reveal>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D88420]">
              <span
                className="h-[2px] w-6 rounded-full bg-[#F09A35]"
                aria-hidden="true"
              />
              <span>Our Positioning</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold text-[#2469B5] sm:text-3xl">
              An integrated partner for organisational development
            </h3>
          </Reveal>

          <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {POSITIONING.map((item) => (
              <StaggerItem key={item.number}>
                <div className="flex h-full flex-col rounded-2xl border border-[#DCE8F6] bg-[#F4F8FE] p-6 transition-all hover:border-[#2469B5]/35 hover:bg-white hover:shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF2E0] text-xs font-bold text-[#D88420]">
                      {item.number}
                    </span>
                    <h4 className="text-base font-bold text-[#2469B5]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Bottom Signature Callout matching PDF Page 2 */}
        <Reveal delay={0.12} className="mt-12">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border-l-4 border-[#F09A35] bg-[#E5F1FF]/85 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <p className="font-display text-xl font-bold text-[#2469B5] sm:text-2xl">
              Empowering People.{" "}
              <span className="text-[#F09A35]">Enabling Progress.</span>
            </p>
            <a
              href="#framework"
              className="text-sm font-semibold text-[#2469B5] underline decoration-[#F09A35] decoration-2 underline-offset-4 transition-colors hover:text-[#1A4E8A]"
            >
              Discover the Seven Pillars
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
