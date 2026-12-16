"use client";

import {
  Database,
  BarChart3,
  FileSpreadsheet,
  Code2,
  Sparkles,
  LineChart,
  Layers,
  Table2,
  Cpu,
  Search,
  Sigma,
  TrendingUp,
  MessageSquareCode,
  PieChart,
  Server,
  Workflow,
} from "lucide-react";
import type { BrandIconKey } from "@/data/portfolio";

export function SkillBrandIcon({
  iconKey,
  className = "w-4 h-4",
}: {
  iconKey: BrandIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "powerbi":
      return <BarChart3 className={`${className} text-amber-600`} />;
    case "powerquery":
      return <Workflow className={`${className} text-blue-700`} />;
    case "excel":
      return <FileSpreadsheet className={`${className} text-emerald-700`} />;
    case "xlookup":
      return <Table2 className={`${className} text-emerald-600`} />;
    case "sql":
      return <Database className={`${className} text-blue-700`} />;
    case "window":
      return <Layers className={`${className} text-sky-700`} />;
    case "mysql":
      return <Server className={`${className} text-sky-700`} />;
    case "postgresql":
      return <Database className={`${className} text-indigo-700`} />;
    case "python":
      return <Code2 className={`${className} text-blue-600`} />;
    case "numpy":
      return <Cpu className={`${className} text-cyan-700`} />;
    case "eda":
      return <Search className={`${className} text-blue-700`} />;
    case "stats":
      return <Sigma className={`${className} text-violet-700`} />;
    case "ml":
      return <TrendingUp className={`${className} text-blue-700`} />;
    case "genai":
      return <Sparkles className={`${className} text-blue-600`} />;
    case "prompt":
      return <MessageSquareCode className={`${className} text-indigo-600`} />;
    case "chart":
    default:
      return <PieChart className={`${className} text-sky-700`} />;
  }
}
