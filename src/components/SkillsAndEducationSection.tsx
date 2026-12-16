"use client";

import { motion } from "framer-motion";
import { GraduationCap, Sparkles, Download, FileText } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SkillBrandIcon } from "@/components/SkillBrandIcon";

export function SkillsAndEducationSection() {
  const row1Loop = [
    ...PORTFOLIO_DATA.skillSlidesRow1,
    ...PORTFOLIO_DATA.skillSlidesRow1,
  ];
  const row2Loop = [
    ...PORTFOLIO_DATA.skillSlidesRow2,
    ...PORTFOLIO_DATA.skillSlidesRow2,
  ];

  return (
    <>
      <section
        id="skills"
        className="py-20 sm:py-24 section-blue-soft border-b border-blue-200/80 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mb-12"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-700 mb-2">
              03 // SKILLS &amp; TOOLS
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0A2540] tracking-tight">
              Analytics, BI &amp; Database Skills
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PORTFOLIO_DATA.skillDomains.map((group, idx) => (
              <motion.div
                key={group.domain}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white/85 backdrop-blur-md border border-blue-200 hover:border-blue-500 p-6 sm:p-7 transition-all shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-[#0A2540]">
                    {group.domain}
                  </h3>
                  <span className="font-mono text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                    {group.code}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      whileHover={{ scale: 1.04, y: -1 }}
                      className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg bg-[#F0F7FF] text-[#0A2540] border border-blue-200/90 hover:border-blue-500 transition-colors cursor-default"
                    >
                      <SkillBrandIcon iconKey={skill.icon} className="w-4 h-4 shrink-0" />
                      <span>{skill.name}</span>
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Auto-Scrolling Skills Ticker With Icons */}
        <div className="mt-14 pt-8 border-t border-blue-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-blue-800">
              <Sparkles className="w-4 h-4 text-blue-600" />
              SKILLS MARQUEE · HOVER TO PAUSE
            </span>
          </div>

          <div className="marquee-wrapper relative space-y-4">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#E4F0FF] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#E4F0FF] to-transparent"
              aria-hidden="true"
            />

            <div className="animate-marquee-left gap-4 px-2">
              {row1Loop.map((item, idx) => (
                <div
                  key={`r1-${item.name}-${idx}`}
                  className="shrink-0 w-64 rounded-xl bg-white/90 backdrop-blur-sm border border-blue-200 hover:border-blue-500 px-4 py-3.5 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="h-8 w-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                      <SkillBrandIcon iconKey={item.icon} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0A2540] truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {item.category}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-800 border border-blue-200 shrink-0">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="animate-marquee-right gap-4 px-2">
              {row2Loop.map((item, idx) => (
                <div
                  key={`r2-${item.name}-${idx}`}
                  className="shrink-0 w-64 rounded-xl bg-gradient-to-r from-white/95 to-blue-50/95 backdrop-blur-sm border border-blue-200 hover:border-blue-500 px-4 py-3.5 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="h-8 w-8 rounded-lg bg-white border border-blue-200 flex items-center justify-center shrink-0">
                      <SkillBrandIcon iconKey={item.icon} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0A2540] truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {item.category}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold px-2 py-1 rounded bg-[#0A2540] text-sky-300 shrink-0">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Light Education Note + Resume Download Block */}
      <section
        id="resume"
        className="py-20 sm:py-24 section-blue-tint tech-grid-blue border-b border-blue-200/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-2xl bg-white/90 backdrop-blur-md border border-blue-200 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-blue-700 mb-4">
              <GraduationCap className="w-4 h-4" />
              <span>EDUCATION</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PORTFOLIO_DATA.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl bg-[#F0F7FF] border border-blue-200/80 p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-sm font-bold text-[#0A2540]">
                      {edu.degree}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {edu.institution}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-blue-800 bg-white border border-blue-200 px-2.5 py-1 rounded shrink-0">
                    {edu.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#06182C] via-[#0B2D52] to-[#1D4ED8] text-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg shadow-blue-900/15">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-white/15 border border-sky-300/30 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-sky-300" />
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
                  RESUME
                </p>
                <h3 className="text-xl sm:text-2xl font-bold mt-1">
                  Download Resume — {PORTFOLIO_DATA.profile.name}
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 mt-1">
                  Data Analyst · SQL, Python, Power BI &amp; Excel · Generative AI Intern
                </p>
              </div>
            </div>

            <a
              href={PORTFOLIO_DATA.profile.resumePdfPath}
              download="Srinathan_V_Data_Analyst_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-blue-50 text-[#0A2540] text-sm font-bold px-6 py-3.5 transition-colors shrink-0 shadow-sm"
            >
              <Download className="w-4 h-4 text-blue-700" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
