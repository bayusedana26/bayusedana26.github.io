import { ExpertiseGroup, ToolItem } from "@/types";

export const expertiseGroups: ExpertiseGroup[] = [
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    summary:
      "Applying generative AI, machine learning, and data analytics to operational workflows, training programs, and working prototypes.",
    items: [
      {
        name: "Generative AI",
        evidence:
          "Delivered generative AI training for Bank Indonesia KPw Jawa Timur, Dana Pensiun, and AshaEdu educators.",
        confirmed: true,
      },
      {
        name: "Prompt Engineering",
        evidence:
          "Structured prompt design for content creation and lesson module workflows in educator workshops.",
        confirmed: true,
      },
      {
        name: "Retrieval-Augmented Generation",
        evidence: "Pending confirmation of public project or engagement evidence.",
        confirmed: false,
      },
      {
        name: "AI Application Development",
        evidence:
          "Built Python NLP sentiment analysis and deep-learning computer vision detection pipelines in Google Colab.",
        confirmed: true,
      },
      {
        name: "AI Workflow Automation",
        evidence:
          "Trained financial operations teams at Dana Pensiun institutions on AI-assisted administrative workflows.",
        confirmed: true,
      },
      {
        name: "Machine Learning",
        evidence:
          "freeCodeCamp Machine Learning with Python certified (2024) and BINUS Online Learning guest instructor.",
        confirmed: true,
      },
      {
        name: "Data Analytics",
        evidence:
          "Transaction analytics at PT Indofun, Tableau Public dashboards, and Data Analyst BNSP coaching.",
        confirmed: true,
      },
      {
        name: "AI Integration",
        evidence:
          "Curriculum instruction on integrating AI APIs into practical data and product workflows at Asosiasi AI Indonesia.",
        confirmed: true,
      },
    ],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    summary:
      "Grounded in backend engineering, relational querying, system integrations, and production web interfaces.",
    items: [
      {
        name: "Backend Development",
        evidence:
          "Built backend services with Node.js and Express in Agile sprints at PT Glints Indonesia Group.",
        confirmed: true,
      },
      {
        name: "REST API",
        evidence:
          "Engineered, tested, and debugged RESTful endpoints with peer code reviews and automated unit tests.",
        confirmed: true,
      },
      {
        name: "Database Design",
        evidence:
          "HackerRank SQL (Advanced) certified (2024), covering joins, window functions, CTEs, and query tuning.",
        confirmed: true,
      },
      {
        name: "System Integration",
        evidence:
          "Coordinated fintech payment gateway integrations with ShopeePay and DANA at PT Indofun Digital Technology.",
        confirmed: true,
      },
      {
        name: "Web Application Development",
        evidence:
          "Built and shipped web dashboards and business portals including the Jakarta regional monitoring dashboard.",
        confirmed: true,
      },
      {
        name: "Software Architecture",
        evidence: "Pending confirmation of dedicated architecture ownership.",
        confirmed: false,
      },
      {
        name: "Git & Version Control",
        evidence:
          "Daily Git workflow across backend sprint delivery, peer reviews, and independent software projects.",
        confirmed: true,
      },
    ],
  },
  {
    id: "product-digital-solutions",
    title: "Product & Digital Solutions",
    summary:
      "Bridging technical constraints and business goals through clear scoping, documentation, and hands-on consultation.",
    items: [
      {
        name: "Product Thinking",
        evidence:
          "Collaborated with cross-functional teams on product launches, customer behavior analysis, and curriculum products.",
        confirmed: true,
      },
      {
        name: "Business Process Analysis",
        evidence:
          "Consulted with MSME clients and operations teams to map workflows and evaluate cost, security, and maintenance trade-offs.",
        confirmed: true,
      },
      {
        name: "Problem Solving",
        evidence:
          "Translating operational bottlenecks into data dashboards, automation workflows, and practical learning modules.",
        confirmed: true,
      },
      {
        name: "Digital Product Development",
        evidence:
          "Supported launch campaigns and player support tools for Idle Dynasty (Google Play Store Awards 2021 winner).",
        confirmed: true,
      },
      {
        name: "Workflow Automation",
        evidence:
          "Advised SMEs, agencies, and pension fund teams on automating repetitive data and reporting processes.",
        confirmed: true,
      },
      {
        name: "Technical Documentation",
        evidence:
          "Authored API runbooks, internal SOPs, and the public Idle Dynasty player guides portal.",
        confirmed: true,
      },
      {
        name: "Solution Architecture",
        evidence: "Pending confirmation of enterprise solution architecture scope.",
        confirmed: false,
      },
    ],
  },
];

export const tools: ToolItem[] = [
  { name: "Python", icon: "python" },
  { name: "SQL", icon: "sql" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Express" },
  { name: "Git" },
  { name: "Google Colab", icon: "colab" },
  { name: "Tableau", icon: "tableau" },
  { name: "Looker Studio" },
  { name: "Scikit-learn" },
  { name: "TensorFlow" },
];
