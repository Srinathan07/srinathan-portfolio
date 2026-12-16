"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight, Terminal, Download } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#EBF4FF]/90 backdrop-blur-md border-b border-blue-200/80 shadow-xs"
          : "bg-[#E8F2FF]/85 backdrop-blur-sm border-b border-blue-200/50"
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="h-[3px] bg-gradient-to-r from-[#0A2540] via-blue-600 to-sky-400 origin-left"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#overview"
          className="flex items-center gap-2.5 text-[#0A2540] font-semibold tracking-tight group"
        >
          <span className="h-7 w-7 rounded-md bg-[#0A2540] group-hover:bg-blue-700 text-white flex items-center justify-center text-xs font-mono font-bold transition-colors">
            SV
          </span>
          <span className="text-base font-bold text-[#0A2540]">
            {PORTFOLIO_DATA.profile.name}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-blue-800 bg-white/80 border border-blue-200 px-2 py-0.5 rounded">
            <Terminal className="w-3 h-3 text-blue-600" />
            DATA_ANALYST
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {PORTFOLIO_DATA.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="#resume"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/90 hover:bg-white text-[#0A2540] border border-blue-300 text-xs font-semibold px-3.5 py-2 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-blue-700" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A2540] hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 transition-colors shadow-xs"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-blue-100/70"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#EFF6FF] border-b border-blue-200 px-4 pt-2 pb-5 space-y-2">
          {PORTFOLIO_DATA.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-blue-700"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#resume"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0A2540] text-white text-sm font-medium px-4 py-2.5"
          >
            <Download className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>
      )}
    </header>
  );
}
