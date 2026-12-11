import { ExpertiseGroup, ToolItem } from "@/types";

export const expertiseGroups: ExpertiseGroup[] = [
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    summary: "Practical generative AI, ML pipelines, computer vision, and analytics.",
    items: [
      {
        name: "Generative AI & Prompting",
        evidence: "Bank Indonesia, Dana Pensiun & educator workshops",
        confirmed: true,
      },
      {
        name: "AI Applications & Computer Vision",
        evidence: "NLP sentiment, YOLO object detection & aerial CV",
        confirmed: true,
      },
      {
        name: "Machine Learning",
        evidence: "freeCodeCamp ML certified & BINUS Online sessions",
        confirmed: true,
      },
      {
        name: "AI Workflow Automation",
        evidence: "Operational AI adoption for finance & SME teams",
        confirmed: true,
      },
      {
        name: "Data Analytics & BI",
        evidence: "Indofun transaction analytics, Tableau & SQL",
        confirmed: true,
      },
      {
        name: "AI API Integration",
        evidence: "Hands-on AI integration workshops & prototypes",
        confirmed: true,
      },
      {
        name: "Retrieval-Augmented Generation",
        evidence: "Pending public project documentation",
        confirmed: false,
      },
    ],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    summary: "Backend APIs, full JS/Node stack, databases, and integrations.",
    items: [
      {
        name: "Backend & REST APIs",
        evidence: "Node.js & Express Agile delivery at Glints",
        confirmed: true,
      },
      {
        name: "Web Applications",
        evidence: "React, Next.js & production dashboards",
        confirmed: true,
      },
      {
        name: "SQL & NoSQL Databases",
        evidence: "HackerRank SQL Advanced, PostgreSQL & MongoDB",
        confirmed: true,
      },
      {
        name: "System & Payment Integration",
        evidence: "ShopeePay & DANA fintech flows at Indofun",
        confirmed: true,
      },
      {
        name: "Git & Code Quality",
        evidence: "Unit testing, debugging & peer code reviews",
        confirmed: true,
      },
      {
        name: "Software Architecture",
        evidence: "Pending dedicated architecture documentation",
        confirmed: false,
      },
    ],
  },
  {
    id: "product-digital-solutions",
    title: "Product & Digital Solutions",
    summary: "Turning business needs into scoped, maintainable solutions.",
    items: [
      {
        name: "Product Thinking & Launches",
        evidence: "Idle Dynasty campaigns & curriculum products",
        confirmed: true,
      },
      {
        name: "Business & Process Analysis",
        evidence: "Cost, security & tech trade-offs for MSMEs",
        confirmed: true,
      },
      {
        name: "Workflow Automation",
        evidence: "Data reporting & operational process streamlining",
        confirmed: true,
      },
      {
        name: "Technical Documentation",
        evidence: "API runbooks, SOPs & public player guides",
        confirmed: true,
      },
      {
        name: "Solution Architecture",
        evidence: "Pending enterprise architecture documentation",
        confirmed: false,
      },
    ],
  },
];

export const tools: ToolItem[] = [
  // Row 1: Software & JS Stack
  { name: "Python", icon: "python", group: "engineering" },
  { name: "JavaScript", icon: "javascript", group: "engineering" },
  { name: "TypeScript", icon: "typescript", group: "engineering" },
  { name: "Node.js", icon: "nodejs", group: "engineering" },
  { name: "Express", icon: "express", group: "engineering" },
  { name: "React", icon: "react", group: "engineering" },
  { name: "Next.js", icon: "nextjs", group: "engineering" },
  { name: "PostgreSQL / SQL", icon: "postgresql", group: "engineering" },
  { name: "MySQL", icon: "mysql", group: "engineering" },
  { name: "MongoDB / NoSQL", icon: "mongodb", group: "engineering" },
  { name: "Firebase", icon: "firebase", group: "engineering" },
  { name: "Google Apps Script", icon: "appsscript", group: "engineering" },
  { name: "Git", icon: "git", group: "engineering" },
  { name: "GitHub", icon: "github", group: "engineering" },

  // Row 2: AI, Vision & Data Stack
  { name: "Google Colab", icon: "colab", group: "ai-data" },
  { name: "Jupyter", icon: "jupyter", group: "ai-data" },
  { name: "Pandas", icon: "pandas", group: "ai-data" },
  { name: "NumPy", icon: "numpy", group: "ai-data" },
  { name: "Scikit-learn", icon: "scikitlearn", group: "ai-data" },
  { name: "TensorFlow", icon: "tensorflow", group: "ai-data" },
  { name: "YOLO", icon: "yolo", group: "ai-data" },
  { name: "OpenCV", icon: "opencv", group: "ai-data" },
  { name: "Tableau", icon: "tableau", group: "ai-data" },
  { name: "Looker Studio", icon: "looker", group: "ai-data" },
];
