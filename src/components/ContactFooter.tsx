"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Calendar, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function ContactFooter() {
  const { profile } = PORTFOLIO_DATA;

  const links = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail className="w-4 h-4 text-blue-700" />,
      external: false,
    },
    {
      label: "Phone / WhatsApp",
      value: profile.phone,
      href: profile.whatsappUrl,
      icon: <Phone className="w-4 h-4 text-blue-700" />,
      external: true,
    },
    {
      label: "LinkedIn",
      value: profile.linkedinHandle,
      href: profile.linkedinUrl,
      icon: <LinkedinIcon className="w-4 h-4 text-blue-700" />,
      external: true,
    },
    {
      label: "GitHub",
      value: profile.githubHandle,
      href: profile.githubUrl,
      icon: <GithubIcon className="w-4 h-4 text-[#0A2540]" />,
      external: true,
    },
    {
      label: "Schedule a Call",
      value: "Calendly · 30 Min Intro",
      href: profile.calendlyUrl,
      icon: <Calendar className="w-4 h-4 text-blue-700" />,
      external: true,
    },
  ];

  return (
    <footer id="contact" className="py-20 sm:py-24 section-blue-soft">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-gradient-to-br from-[#06182C] via-[#0B2D52] to-[#1D4ED8] text-white p-8 sm:p-12 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-lg shadow-blue-900/15"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300 mb-2">
              05 // CONTACT
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Get in Touch
            </h2>
            <p className="mt-3 text-sm sm:text-base text-blue-100 leading-relaxed">
              Open to Data Analyst roles, analytics projects, and technical interviews.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-blue-50 text-[#0A2540] text-sm font-semibold px-5 py-3 transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-700" />
              <span>Send Email</span>
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-[#06182C] text-sm font-bold px-5 py-3 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </motion.a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {links.map((item, idx) => (
            <motion.a
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="group rounded-xl bg-white/85 backdrop-blur-xs hover:bg-white border border-blue-200 hover:border-blue-500 p-4 flex flex-col justify-between transition-all shadow-2xs hover:shadow-md"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="h-8 w-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                  {item.icon}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition-colors" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500">
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-semibold text-[#0A2540] truncate">
                  {item.value}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span className="font-mono font-semibold text-blue-800">
            SQL · PYTHON · POWER BI · EXCEL
          </span>
        </div>
      </div>
    </footer>
  );
}
