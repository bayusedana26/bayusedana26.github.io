import { Certification, Education, ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  // 3 Official Full-Time Roles
  {
    id: "asosiasi-ai-indonesia",
    organization: "Asosiasi AI Indonesia",
    logo: {
      src: "/images/organizations/asosiasi-ai-icon.webp",
      width: 160,
      height: 160,
    },
    role: "Instructor & Assessor: Applied AI & Data Analytics",
    start: "Jul 2026",
    end: "Present",
    current: true,
    employmentType: "Full-Time",
    summary:
      "Leading applied AI instruction, curriculum design, and internal training assessments for corporate, government, and university cohorts.",
    responsibilities: [
      "Design practical training curricula in generative AI, Python data analytics, machine learning, and AI API integration.",
      "Deliver online and offline workshops for corporate teams, public institutions, and university students.",
      "Evaluate participant projects and provide structured technical feedback across training programs.",
    ],
    achievements: [
      "Delivered training across Bank Indonesia (Pusat, Jawa Timur, Sulsel, Semarang & Banten), BINUS University, Universitas Trisakti, Unika Atma Jaya, Universitas Ciputra Surabaya, Universitas Terbuka, Pusdiklat TNI, and Dana Pensiun.",
    ],
    techStack: [
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "postgresql" },
      { name: "Google Colab", icon: "colab" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "Scikit-learn", icon: "scikitlearn" },
      { name: "OpenCV", icon: "opencv" },
      { name: "YOLO", icon: "yolo" },
      { name: "Looker Studio", icon: "looker" },
      { name: "Tableau", icon: "tableau" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Google Apps Script", icon: "appsscript" },
    ],
  },
  {
    id: "indofun-digital-technology",
    organization: "PT Indofun Digital Technology",
    logo: {
      src: "/images/organizations/indofun.webp",
      width: 160,
      height: 160,
    },
    role: "Business Support & Analytics Specialist",
    start: "Jun 2021",
    end: "Aug 2022",
    current: false,
    employmentType: "Full-Time",
    summary:
      "Coordinated fintech payment integrations, daily player analytics, and operational documentation across live mobile game titles.",
    responsibilities: [
      "Coordinated fintech payment gateway integrations with ShopeePay and DANA alongside server reconciliation.",
      "Analyzed daily transaction behavior and retention metrics to support live-ops campaigns and product decisions.",
      "Authored player user guides, API runbooks, and internal Standard Operating Procedures (SOPs).",
    ],
    achievements: [
      "Contributed to 25% revenue growth through customer behavior and technical requirements analysis.",
      "Supported the launch of Idle Dynasty, Google Play Store Awards 2021 winner.",
    ],
    techStack: [
      { name: "SQL", icon: "postgresql" },
      { name: "Tableau", icon: "tableau" },
      { name: "Spreadsheets / Excel", icon: "spreadsheets" },
      { name: "REST APIs", icon: "api" },
      { name: "ShopeePay API", icon: "payment" },
      { name: "DANA API", icon: "payment" },
    ],
  },
  {
    id: "glints-software-trainee",
    organization: "PT Glints Indonesia Group",
    logo: {
      src: "/images/organizations/glints.webp",
      width: 210,
      height: 160,
    },
    role: "Software Engineer Trainee (Backend)",
    start: "Mar 2021",
    end: "Jun 2021",
    current: false,
    employmentType: "Full-Time",
    summary:
      "Engineered and tested Node.js backend services inside an Agile Scrum engineering team.",
    responsibilities: [
      "Built backend RESTful APIs using Node.js and Express across Agile (Scrum) sprints.",
      "Wrote automated unit tests, debugged endpoints, and participated in peer code reviews with senior engineers.",
      "Optimized relational database queries and verified endpoint stability prior to staging releases.",
    ],
    achievements: [],
    techStack: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "JavaScript", icon: "javascript" },
      { name: "PostgreSQL / SQL", icon: "postgresql" },
      { name: "REST APIs", icon: "api" },
      { name: "Git", icon: "git" },
    ],
  },

  // 1 Consolidated Freelance Track (since Feb 2023)
  {
    id: "freelance-consulting-training",
    organization: "Independent Consulting, Training & Mentorship",
    role: "Freelance IT Consultant, Technical Trainer & Mentor",
    start: "Feb 2023",
    end: "Present",
    current: true,
    employmentType: "Freelance",
    summary:
      "Parallel independent practice advising MSMEs and agencies on software/data workflows while mentoring learners in Python, SQL, and applied analytics.",
    responsibilities: [
      "Consult with MSMEs, startups, and students to scope digital solutions and compare cost, security, and maintenance trade-offs.",
      "Build data automation workflows, web portals, and executive pitch decks for product validation and strategy.",
      "Mentor learners in Python, SQL, and Data Analysis through Belajarlagi and ITSTEP Academy.",
      "Deliver practical workshops and guest sessions for universities and institutional cohorts.",
    ],
    achievements: [
      "Mentored 100+ participants across Belajarlagi and ITSTEP Academy on real-world Python and SQL projects.",
    ],
    techStack: [
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "postgresql" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Google Apps Script", icon: "appsscript" },
      { name: "Looker Studio", icon: "looker" },
      { name: "Tableau", icon: "tableau" },
    ],
  },
];

export const education: Education[] = [
  {
    id: "umy",
    institution: "Universitas Muhammadiyah Yogyakarta",
    degree: "Bachelor of Government Studies",
    period: "Graduated 2020",
    gpa: "GPA 3.58 / 4.00",
    logo: {
      src: "/images/organizations/umy.webp",
      width: 163,
      height: 160,
    },
  },
  {
    id: "usm",
    institution: "Universiti Sains Malaysia",
    degree: "Exchange Scholar Program",
    period: "2016 - 2017",
    logo: {
      src: "/images/organizations/usm.svg",
      width: 192,
      height: 204,
    },
  },
];

export const certifications: Certification[] = [
  {
    id: "fcc-machine-learning-python",
    title: "Machine Learning with Python",
    issuer: "freeCodeCamp",
    date: "Dec 2024",
    credentialId: "bayusedana26",
    verifyUrl:
      "https://www.freecodecamp.org/certification/bayusedana26/machine-learning-with-python-v7",
    image: {
      src: "/images/certificates/fcc-machine-learning.webp",
      width: 1400,
      height: 790,
      alt: "freeCodeCamp Machine Learning with Python Developer Certification awarded to Bayu Sedana",
    },
  },
  {
    id: "fcc-data-analysis-python",
    title: "Data Analysis with Python",
    issuer: "freeCodeCamp",
    date: "2024",
    credentialId: "bayusedana26",
    verifyUrl:
      "https://www.freecodecamp.org/certification/bayusedana26/data-analysis-with-python-v7",
    image: {
      src: "/images/certificates/fcc-data-analysis.webp",
      width: 1400,
      height: 790,
      alt: "freeCodeCamp Data Analysis with Python Developer Certification awarded to Bayu Sedana",
    },
  },
  {
    id: "hackerrank-sql-advanced",
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    date: "Sep 2024",
    credentialId: "8681805399c9",
    verifyUrl: "https://www.hackerrank.com/certificates/8681805399c9",
    image: {
      src: "/images/certificates/hackerrank-sql-advanced.webp",
      width: 1146,
      height: 600,
      alt: "HackerRank SQL Advanced certificate awarded to Bayu Sedana",
    },
  },
  {
    id: "fortinet-cybersecurity-fundamentals",
    title: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet Training Institute",
    date: "Aug 2025",
    credentialId: "2898741129BS",
    image: {
      src: "/images/certificates/fortinet-fundamentals.webp",
      width: 1200,
      height: 848,
      alt: "Fortinet Certified Fundamentals in Cybersecurity certificate awarded to Bayu Sedana",
    },
  },
  {
    id: "fortinet-certified-associate",
    title: "Fortinet Certified Associate (FCA)",
    issuer: "IBM SkillsBuild · Fortinet",
    date: "Aug 2025",
    credentialId: "PLAN-3B9FFEDE788B",
    image: {
      src: "/images/certificates/fortinet-fca.webp",
      width: 1200,
      height: 848,
      alt: "Fortinet Certified Associate cybersecurity certificate awarded to Bayu Sedana",
    },
  },
];
