import Image from "next/image";
import { NAV_LINKS, PILLARS, SITE_CONFIG } from "@/data/abhigyanData";

interface FooterProps {
  onSelectPillar?: (pillarId: string) => void;
}

export function Footer({ onSelectPillar }: FooterProps) {
  return (
    <footer className="bg-[#0F2744] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block">
              <Image
                src="/images/brand/abhigyan-logo-white.png"
                alt="ABHIGYAN – Learning & Leadership"
                width={130}
                height={80}
                className="h-14 w-auto"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.heroTagline} A corporate training initiative by{" "}
              <span className="font-semibold text-white">
                {SITE_CONFIG.parentOrg}
              </span>
              , building capable, confident and future-ready teams through
              purposeful, experience-led learning.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200">
              <span
                className="h-2 w-2 rounded-full bg-[#F09A35]"
                aria-hidden="true"
              />
              <span>
                Backed by{" "}
                <strong className="font-semibold text-white">
                  MeraPath Limited
                </strong>{" "}
                (Est. 2004)
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F09A35]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Let&apos;s Connect
                </a>
              </li>
            </ul>
          </div>

          {/* Seven Pillars Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F09A35]">
              Seven Signature Pillars
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <a
                    href={`#pillar-${pillar.id}`}
                    onClick={(e) => {
                      if (onSelectPillar) {
                        e.preventDefault();
                        onSelectPillar(pillar.id);
                      }
                    }}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-xs text-[#F09A35]">
                      {pillar.number}
                    </span>
                    <span>
                      {pillar.name}{" "}
                      <span className="text-xs text-slate-400">
                        · {pillar.category}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders & MeraPath */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F09A35]">
              Contact &amp; Parent Organisation
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-400">
                  Email
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-200">
                  {SITE_CONFIG.contactEmail ??
                    SITE_CONFIG.contactPlaceholders.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-400">
                  Phone
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-200">
                  {SITE_CONFIG.contactPhone ??
                    SITE_CONFIG.contactPlaceholders.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-400">
                  Website
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-200">
                  {SITE_CONFIG.contactWebsite ??
                    SITE_CONFIG.contactPlaceholders.website}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; 2026 ABHIGYAN – Learning &amp; Leadership. A Corporate
            Training Initiative by MeraPath Limited.
          </p>
          <p className="text-slate-400">
            Learn with Purpose · Lead with Confidence · Grow with Impact
          </p>
        </div>
      </div>
    </footer>
  );
}
