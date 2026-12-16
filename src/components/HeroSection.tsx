"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Mail,
  Database,
  BarChart3,
  Download,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function HeroSection() {
  const { profile } = PORTFOLIO_DATA;
  const [imgError, setImgError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rolesAnimated.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [profile.rolesAnimated.length]);

  return (
    <section
      id="overview"
      className="relative overflow-hidden hero-blue-gradient tech-grid-blue border-b border-blue-200/80 pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <motion.div
        animate={{
          x: [0, 35, -15, 0],
          y: [0, -25, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-20 -left-16 h-80 w-80 rounded-full bg-sky-300/35 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 30, -15, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-24 right-0 h-96 w-96 rounded-full bg-blue-400/25 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-blue-300/80 px-3.5 py-1.5 mb-6 backdrop-blur-md shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
              </span>
              <span className="font-mono text-[11px] font-semibold text-blue-900 uppercase tracking-wider">
                {profile.availability}
              </span>
              <span className="text-blue-200">|</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                {profile.location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#0A2540] tracking-tight leading-[1.12]">
              {profile.name}
            </h1>

            <div className="mt-3 h-8 sm:h-9 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={profile.rolesAnimated[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32 }}
                  className="font-mono text-sm sm:text-lg font-bold text-blue-700 tracking-wide"
                >
                  &gt; {profile.rolesAnimated[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              {profile.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-slate-800">
              <motion.span
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-1.5 font-medium bg-white/85 backdrop-blur-xs border border-blue-200 px-3 py-1.5 rounded-lg shadow-2xs"
              >
                <Database className="w-4 h-4 text-blue-600" />
                SQL · MySQL · PostgreSQL
              </motion.span>
              <motion.span
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-1.5 font-medium bg-white/85 backdrop-blur-xs border border-blue-200 px-3 py-1.5 rounded-lg shadow-2xs"
              >
                <BarChart3 className="w-4 h-4 text-blue-600" />
                Power BI · DAX · Excel
              </motion.span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0A2540] to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white text-sm font-semibold px-5 py-3.5 transition-all shadow-md shadow-blue-900/15"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href="#resume"
                className="inline-flex items-center gap-2 rounded-xl bg-white/90 hover:bg-white text-[#0A2540] border border-blue-300 hover:border-blue-500 text-sm font-semibold px-5 py-3.5 transition-all shadow-2xs"
              >
                <Download className="w-4 h-4 text-blue-600" />
                <span>Download Resume</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-50/90 hover:bg-blue-100 text-blue-900 border border-blue-200 text-sm font-semibold px-4 py-3.5 transition-all"
              >
                <Mail className="w-4 h-4 text-blue-600" />
                <span>{profile.email}</span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[345px]">
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2 absolute -left-9 top-9 z-20 rounded-xl bg-white/95 backdrop-blur-md border border-blue-300 px-3.5 py-2 shadow-lg shadow-blue-900/10"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] font-bold text-[#0A2540]">
                  SQL · PYTHON · POWER BI
                </span>
              </motion.div>

              <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-blue-200 p-3.5 shadow-xl shadow-blue-900/10">
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-b from-[#0E2A4D] to-[#06182C] border border-blue-300/60">
                  {!imgError ? (
                    <Image
                      src={profile.photoUrl}
                      alt={`${profile.name} - Data Analyst`}
                      fill
                      priority
                      sizes="345px"
                      className="object-cover object-top"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
                      <div className="h-20 w-20 rounded-full bg-blue-500/30 border border-sky-300/50 flex items-center justify-center text-2xl font-bold mb-3">
                        SV
                      </div>
                      <p className="font-semibold text-base">{profile.name}</p>
                      <p className="text-xs text-sky-200 mt-1">
                        Data Analyst · {profile.location}
                      </p>
                      <p className="text-[11px] text-blue-200/80 mt-4 font-mono">
                        Add photo at public/images/avatar-cutout.png
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3.5 pt-3 border-t border-blue-100 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-[#0A2540]">
                      {profile.name}
                    </div>
                    <div className="font-mono text-[11px] text-slate-600">
                      {profile.title.toUpperCase()}
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-md bg-blue-100/80 px-2.5 py-1 font-mono text-xs font-bold text-blue-800 border border-blue-300">
                    PORTFOLIO
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
