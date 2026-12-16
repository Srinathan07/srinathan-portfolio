export type BrandIconKey =
  | "sql"
  | "window"
  | "powerbi"
  | "powerquery"
  | "python"
  | "numpy"
  | "mysql"
  | "postgresql"
  | "excel"
  | "xlookup"
  | "eda"
  | "stats"
  | "ml"
  | "genai"
  | "prompt"
  | "chart";

export interface CaseStudy {
  id: string;
  tag: string;
  year: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  imageAlt?: string;
  previewBadge?: string;
  externalUrl?: string;
  externalLabel?: string;
  highlights: string[];
  tools: string[];
  sqlSnippet: string;
}

export interface ExperienceEntry {
  period: string;
  durationBadge: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  certificateNote: string;
  summary: string;
  achievements: string[];
}

export interface SkillDomain {
  domain: string;
  code: string;
  skills: { name: string; icon: BrandIconKey }[];
}

export interface SkillBadgeSlide {
  name: string;
  category: string;
  tag: string;
  icon: BrandIconKey;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Srinathan V",
    title: "Data Analyst",
    rolesAnimated: [
      "SQL & Relational Data Analyst",
      "Power BI & DAX Developer",
      "Python EDA & Statistical Analysis",
      "Generative AI & RAG Workflows",
    ],
    summary:
      "Data Analyst focused on SQL querying, Power BI dashboards, Excel modeling, and Python data analysis—turning raw operational data into clear business insights.",
    location: "Chennai, India",
    availability: "Open to Data Analyst Roles",
    email: "srinathan517@gmail.com",
    phone: "+91 99521 04471",
    whatsappUrl: "https://wa.me/919952104471",
    linkedinUrl: "https://www.linkedin.com/in/srinathan-v/",
    linkedinHandle: "linkedin.com/in/srinathan-v",
    githubUrl: "https://github.com/Srinathan07",
    githubHandle: "github.com/Srinathan07",
    calendlyUrl: "https://calendly.com/srinathan517/30min",
    photoUrl: "/images/avatar-cutout.png",
    resumePdfPath: "/resume/Srinathan_V_Data_Analyst_Resume.pdf",
  },

  nav: [
    { label: "Overview", href: "#overview" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],

  experience: [
    {
      period: "01 July 2026 – 01 August 2026",
      durationBadge: "1 MONTH · CERTIFIED",
      role: "Generative AI Intern",
      organization: "Altruisty Innovation Pvt Ltd",
      location: "Tamil Nadu, India",
      type: "GENERATIVE_AI",
      certificateNote: "Internship Certificate · Issued 05/10/2026",
      summary:
        "Completed a 1-month Generative AI internship at Altruisty Innovation Pvt Ltd, working on prompt engineering, Retrieval-Augmented Generation (RAG), and structured data workflows.",
      achievements: [
        "Built and tested prompt engineering and RAG workflows to retrieve accurate answers from structured and unstructured records.",
        "Processed JSON, CSV, and text datasets using Python for clean model inputs and structured outputs.",
        "Evaluated response accuracy, consistency, and latency across iterative test cases.",
      ],
    },
  ] as ExperienceEntry[],

  caseStudies: [
    {
      id: "powerbi-analytics-project",
      tag: "Power BI & Data Visualization",
      year: "2026",
      title: "Power BI Interactive Analytics Dashboard",
      subtitle:
        "Visual dashboard tracking core KPIs, trends, and category breakdowns with clean data modeling.",
      imageUrl: "/images/powerbi-project-preview.png",
      imageAlt: "Power BI Interactive Analytics Dashboard preview",
      previewBadge: "POWER BI VISUAL",
      externalUrl:
        "https://drive.google.com/file/d/1lwHVPwbJySnwcRkbNQjsSBtVqWFX8zOr/view?usp=drive_link",
      externalLabel: "View Project File",
      highlights: [
        "Cleaned and transformed source tables with Power Query and built DAX measures for KPI tracking.",
        "Designed interactive filters and trend visuals for quick performance comparisons.",
      ],
      tools: ["Power BI", "DAX", "Power Query", "KPI Reporting", "Excel"],
      sqlSnippet: `-- KPI Summary Query for BI Reporting
SELECT category_name,
       COUNT(*) AS total_records,
       SUM(metric_value) AS total_value
FROM analytics_summary
GROUP BY category_name
ORDER BY total_value DESC;`,
    },
    {
      id: "hospital-operations-sql",
      tag: "MySQL Relational Analytics",
      year: "2026",
      title: "Hospital Operations Analytics",
      subtitle:
        "Relational MySQL database (hospital_operations_analytics) covering schema setup, data validation, joins, subqueries, and CTEs.",
      imageUrl: "/images/hospital-sql-preview.png",
      imageAlt: "Hospital Operations Analytics SQL schema and queries preview",
      previewBadge: "MYSQL RELATIONAL DB",
      externalUrl: "https://github.com/Srinathan07",
      externalLabel: "GitHub Profile",
      highlights: [
        "Structured tables for departments, doctors, patients, appointments, admissions, and treatments with foreign keys and validation checks.",
        "Wrote queries for department workload, completed appointments, monthly admissions, treatment costs, subqueries, and CTEs.",
      ],
      tools: ["MySQL", "Joins", "CTEs", "Subqueries", "Data Validation"],
      sqlSnippet: `USE hospital_operations_analytics;

WITH doctor_performance AS (
  SELECT doc.doctor_id, doc.doctor_name, doc.department_id,
         COUNT(a.appointment_id) AS appointment_count
  FROM doctors doc
  LEFT JOIN appointments a ON doc.doctor_id = a.doctor_id
  GROUP BY doc.doctor_id, doc.doctor_name, doc.department_id
),
department_benchmark AS (
  SELECT a.department_id, AVG(t.treatment_cost) AS average_treatment_cost
  FROM admissions a
  JOIN treatments t ON a.admission_id = t.admission_id
  GROUP BY a.department_id
)
SELECT dp.doctor_name, d.department_name, dp.appointment_count,
       db.average_treatment_cost
FROM doctor_performance dp
JOIN departments d ON dp.department_id = d.department_id;`,
    },
  ] as CaseStudy[],

  skillDomains: [
    {
      domain: "BI & Spreadsheets",
      code: "01 // BI_EXCEL",
      skills: [
        { name: "Power BI", icon: "powerbi" },
        { name: "DAX & Power Query", icon: "powerquery" },
        { name: "Excel & Pivot Tables", icon: "excel" },
        { name: "XLOOKUP & Macros", icon: "xlookup" },
      ],
    },
    {
      domain: "SQL & Databases",
      code: "02 // SQL_DB",
      skills: [
        { name: "SQL Joins & CTEs", icon: "sql" },
        { name: "Window Functions", icon: "window" },
        { name: "MySQL", icon: "mysql" },
        { name: "PostgreSQL", icon: "postgresql" },
      ],
    },
    {
      domain: "Python & Analytics",
      code: "03 // PY_STATS",
      skills: [
        { name: "Python & Pandas", icon: "python" },
        { name: "NumPy", icon: "numpy" },
        { name: "EDA & A/B Testing", icon: "eda" },
        { name: "Forecasting & Charts", icon: "chart" },
      ],
    },
    {
      domain: "Generative AI",
      code: "04 // GEN_AI",
      skills: [
        { name: "LLMs & RAG", icon: "genai" },
        { name: "Prompt Engineering", icon: "prompt" },
        { name: "Statistical Analysis", icon: "stats" },
        { name: "Data Modeling", icon: "ml" },
      ],
    },
  ] as SkillDomain[],

  skillSlidesRow1: [
    { name: "Power BI", category: "BI & Dashboards", tag: "POWER BI", icon: "powerbi" },
    { name: "SQL Joins & CTEs", category: "Relational Querying", tag: "SQL", icon: "sql" },
    { name: "Python & Pandas", category: "Data Analysis", tag: "PYTHON", icon: "python" },
    { name: "MySQL", category: "Relational Database", tag: "MYSQL", icon: "mysql" },
    { name: "Excel & Pivot", category: "Spreadsheets & BI", tag: "EXCEL", icon: "excel" },
    { name: "Power Query & DAX", category: "Data Modeling", tag: "DAX", icon: "powerquery" },
    { name: "PostgreSQL", category: "SQL Database", tag: "PGSQL", icon: "postgresql" },
    { name: "Window Functions", category: "Analytical SQL", tag: "SQL", icon: "window" },
  ] as SkillBadgeSlide[],

  skillSlidesRow2: [
    { name: "LLMs & RAG", category: "Generative AI", tag: "GEN AI", icon: "genai" },
    { name: "Prompt Engineering", category: "AI Workflows", tag: "PROMPT", icon: "prompt" },
    { name: "NumPy", category: "Numerical Arrays", tag: "NUMPY", icon: "numpy" },
    { name: "XLOOKUP & Macros", category: "Excel Automation", tag: "EXCEL", icon: "xlookup" },
    { name: "EDA & A/B Testing", category: "Data Exploration", tag: "EDA", icon: "eda" },
    { name: "Statistics", category: "Hypothesis & Tests", tag: "STATS", icon: "stats" },
    { name: "Forecasting", category: "Trend Modeling", tag: "MODEL", icon: "ml" },
    { name: "Data Visualization", category: "Charts & Reports", tag: "VIZ", icon: "chart" },
  ] as SkillBadgeSlide[],

  education: [
    {
      institution: "Jeppiaar Engineering College",
      degree: "B.Tech in Information Technology (2023 – 2027)",
      detail: "CGPA: 8.02 / 10",
    },
    {
      institution: "Government Model Higher Secondary School",
      degree: "Class 12th (2022 – 2023)",
      detail: "73%",
    },
  ],
};
