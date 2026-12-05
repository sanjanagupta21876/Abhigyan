"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/data/abhigyanData";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Number.POSITIVE_INFINITY };
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: Math.abs(rect.top - 120) };
      });
      const visible = NAV_LINKS.find((item) => {
        const el = document.getElementById(item.id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom > 140;
      });
      if (visible) {
        setActiveId(visible.id);
      } else if (offsets.length > 0 && window.scrollY < 100) {
        setActiveId("home");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D8E7F8] bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: ABHIGYAN Logo */}
        <a
          href="#home"
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] focus-visible:ring-offset-2 rounded-lg"
          aria-label="ABHIGYAN – Learning & Leadership Home"
        >
          <Image
            src="/images/brand/abhigyan-logo-horizontal.png"
            alt="ABHIGYAN – Learning & Leadership"
            width={220}
            height={50}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </a>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] ${
                  isActive
                    ? "bg-[#E5F1FF] text-[#2469B5] font-semibold"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#2469B5]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#2469B5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1A4E8A] hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition-colors hover:bg-[#E5F1FF] hover:text-[#2469B5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2469B5] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#D8E7F8] bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#E5F1FF] text-[#2469B5] font-semibold"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#2469B5]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="mt-2 border-t border-slate-100 pt-3">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2469B5] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1A4E8A]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="h-4 w-4 text-[#F09A35]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
