"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, MapPin, Award, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 section-blue-soft border-b border-blue-200/80"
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
            01 // INTERNSHIP EXPERIENCE
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0A2540] tracking-tight">
            Generative AI Internship
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700">
            Hands-on internship experience working on Generative AI prompts,
            RAG retrieval, and structured data pipelines.
          </p>
        </motion.div>

        <div className="space-y-6">
          {PORTFOLIO_DATA.experience.map((exp) => (
            <motion.article
              key={`${exp.organization}-${exp.period}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-white/90 backdrop-blur-md border border-blue-200 hover:border-blue-500 p-6 sm:p-8 shadow-sm transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-blue-100">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-blue-800 bg-blue-100/80 border border-blue-200 px-2.5 py-0.5 rounded">
                      <Sparkles className="w-3 h-3 text-blue-600" />
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded">
                      <Award className="w-3 h-3 text-emerald-600" />
                      {exp.durationBadge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0A2540]">
                    {exp.role}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                      <Building2 className="w-4 h-4 text-blue-600" />
                      {exp.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-900 bg-blue-50 border border-blue-200 px-3.5 py-2 rounded-lg">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>{exp.period}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">
                    {exp.certificateNote}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-700 leading-relaxed">
                {exp.summary}
              </p>

              <ul className="mt-5 space-y-3">
                {exp.achievements.map((point, i) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.1 }}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
