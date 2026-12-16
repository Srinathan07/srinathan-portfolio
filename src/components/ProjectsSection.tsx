"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Layers,
  Code2,
  ExternalLink,
  Image as ImageIcon,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ProjectsSection() {
  const [selectedId, setSelectedId] = useState<string>(
    PORTFOLIO_DATA.caseStudies[0].id
  );
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const activeCase =
    PORTFOLIO_DATA.caseStudies.find((c) => c.id === selectedId) ||
    PORTFOLIO_DATA.caseStudies[0];

  useEffect(() => {
    setImgFailed((prev) => ({ ...prev, [activeCase.id]: false }));
  }, [activeCase.id]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 section-blue-tint tech-grid-blue border-b border-blue-200/80"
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
            02 // PROJECTS
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0A2540] tracking-tight">
            Analytics &amp; SQL Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700">
            Visual previews, SQL logic, and project work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {PORTFOLIO_DATA.caseStudies.map((study, index) => {
            const isSelected = study.id === activeCase.id;
            return (
              <motion.button
                key={study.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedId(study.id)}
                className={`relative text-left rounded-xl p-5 border transition-all ${
                  isSelected
                    ? "bg-gradient-to-br from-[#0A2540] to-blue-800 text-white border-blue-700 shadow-lg shadow-blue-900/15"
                    : "bg-white/85 backdrop-blur-xs text-[#0A2540] border-blue-200 hover:border-blue-500"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span
                    className={
                      isSelected
                        ? "text-sky-300 font-semibold"
                        : "text-blue-700 font-semibold"
                    }
                  >
                    PROJECT_0{index + 1} · {study.year}
                  </span>
                  {isSelected && (
                    <span className="h-2 w-2 rounded-full bg-sky-300 animate-ping" />
                  )}
                </div>
                <div className="font-bold text-base leading-snug">
                  {study.title}
                </div>
                <div
                  className={`mt-1.5 text-xs ${
                    isSelected ? "text-blue-100" : "text-slate-600"
                  }`}
                >
                  {study.tag}
                </div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.34, ease: "easeOut" }}
            className="rounded-2xl bg-white/90 backdrop-blur-md border border-blue-200 p-6 sm:p-10 shadow-md shadow-blue-900/5"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-blue-100">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-800 bg-blue-100/80 border border-blue-200 px-3 py-1 rounded-md mb-3">
                  <Layers className="w-3.5 h-3.5 text-blue-700" />
                  <span>{activeCase.tag}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A2540]">
                  {activeCase.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeCase.subtitle}
                </p>
              </div>

              {activeCase.externalUrl && (
                <a
                  href={activeCase.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A2540] hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 shrink-0 transition-colors self-start"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{activeCase.externalLabel || "Open Project"}</span>
                </a>
              )}
            </div>

            {activeCase.imageUrl && (
              <div className="my-8">
                <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden bg-[#EBF4FF] border border-blue-200">
                  {!imgFailed[activeCase.id] ? (
                    <Image
                      src={activeCase.imageUrl}
                      alt={activeCase.imageAlt || activeCase.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-cover"
                      onError={() =>
                        setImgFailed((prev) => ({
                          ...prev,
                          [activeCase.id]: true,
                        }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#DCEBFF] via-[#EEF6FF] to-[#D8EAFF]">
                      <div className="h-12 w-12 rounded-xl bg-white border border-blue-300 flex items-center justify-center mb-3 shadow-2xs">
                        <ImageIcon className="w-6 h-6 text-blue-700" />
                      </div>
                      <span className="font-mono text-xs font-bold text-blue-800 bg-white/80 border border-blue-200 px-3 py-1 rounded">
                        {activeCase.previewBadge || "PROJECT PREVIEW"}
                      </span>
                      <p className="mt-2.5 text-sm font-semibold text-[#0A2540]">
                        {activeCase.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-600">
                        Add screenshot at public{activeCase.imageUrl}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
                    Work Summary
                  </h4>
                  <ul className="space-y-3">
                    {activeCase.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Tools Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono text-xs font-medium px-2.5 py-1 rounded-md bg-blue-50 text-blue-900 border border-blue-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl bg-[#06182C] text-slate-100 p-4 border border-blue-900 overflow-x-auto shadow-inner h-full">
                  <div className="flex items-center justify-between text-[11px] font-mono text-sky-300 pb-2 mb-2 border-b border-slate-800">
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" />
                      QUERY_SAMPLE.SQL
                    </span>
                    <span className="text-slate-400">SQL</span>
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-slate-200 whitespace-pre">
                    {activeCase.sqlSnippet}
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
