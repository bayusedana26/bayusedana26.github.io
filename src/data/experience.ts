import { Certification, Education, ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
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
      "Leading applied AI instruction, curriculum design, and BNSP competency assessment for corporate, institutional, and university cohorts.",
    responsibilities: [
      "Develop training materials and curricula in applied machine learning, Python data analytics, and AI API integration aligned with client learning goals.",
      "Deliver online and offline AI training and technical product education to university students and working professionals.",
      "Explain complex AI tools and practical use cases in clear, audience-oriented sessions.",
      "Assess participant competency, provide structured feedback, and guide learners toward national BNSP certification.",
    ],
    achievements: [
      "Notable clients: Bank Indonesia (head office and KPw Jawa Timur), Dana Pensiun Sulselbar, BINUS University, and Universitas Terbuka.",
    ],
    tags: ["Python", "Machine Learning", "Curriculum Design", "BNSP Coaching"],
  },
  {
    id: "independent-it-consultant",
    organization: "IT Solutions, Project Delivery & Custom Decks",
    role: "Independent IT Consultant & Deck Specialist",
    start: "Feb 2023",
    end: "Present",
    current: true,
    employmentType: "Freelance",
    summary:
      "Advising MSMEs, startups, digital agencies, and students on technical scoping, data automation, and executive presentation decks.",
    responsibilities: [
      "Consult with MSME clients, agencies, and students to map business and technical needs and recommend appropriate technology solutions.",
      "Compare implementation alternatives and communicate trade-offs across cost, functionality, security, and maintenance.",
      "Support technical project management, API integrations, and data workflow automation.",
      "Produce executive pitch decks, strategy blueprints, and structured financial models for product validation and fundraising.",
    ],
    achievements: [],
    tags: [
      "Project Management",
      "Custom Pitch Decks",
      "Data Automation",
      "Business Strategy",
    ],
  },
  {
    id: "corporate-trainer-mentor",
    organization: "Technical Trainer & Data Science Mentor",
    role: "Corporate Trainer & Technical Mentor",
    start: "Feb 2023",
    end: "Present",
    current: true,
    employmentType: "Freelance",
    summary:
      "Delivering hands-on data analysis, Python, SQL, and applied AI workshops across public bootcamps, universities, and government institutions.",
    responsibilities: [
      "Deliver in-house AI and data analytics training for institutions including Bank Indonesia KPw Jawa Timur and GenBI Bank Indonesia Sulawesi Selatan.",
      "Lead live presentations and hands-on coding demonstrations adapted to beginner and practitioner cohorts.",
      "Evaluate participant projects and provide actionable feedback aligned with competency standards.",
      "Deliver guest lectures and technical workshops for BINUS Online Learning, Universitas Terbuka, and Pusdiklat TNI.",
    ],
    achievements: [
      "Mentored 100+ participants at Belajarlagi, MySkill, and ITSTEP Academy in Data Analysis, Python, and SQL.",
    ],
    tags: ["Python", "SQL", "In-House Training", "BNSP Coaching", "Bank Indonesia"],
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
      "Analyzed daily transactions, player spending behavior, and retention metrics to inform live-ops events and campaigns.",
      "Collaborated with cross-functional teams on product launches and promotional campaigns.",
      "Authored player user guides, server runbooks, and internal Standard Operating Procedures (SOPs).",
    ],
    achievements: [
      "Contributed to 25% revenue growth through customer behavior and technical requirements analysis.",
      "Supported the launch of Idle Dynasty, Google Play Store Awards 2021 winner.",
    ],
    tags: [
      "Fintech Integration",
      "ShopeePay",
      "DANA",
      "User Analytics",
      "Technical Docs",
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
      "Built and tested Node.js backend services inside an Agile Scrum engineering team.",
    responsibilities: [
      "Engineered backend RESTful APIs using Node.js and Express in Agile (Scrum) sprints.",
      "Wrote automated unit tests, debugged endpoints, and participated in peer code reviews with senior engineers.",
      "Optimized relational database queries and verified endpoint reliability before staging deployments.",
    ],
    achievements: [],
    tags: ["Node.js", "Express", "REST APIs", "Unit Testing", "Agile / Scrum"],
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
    id: "fortinet-cybersecurity-fundamentals",
    title: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet Training Institute",
    date: "Aug 2025",
    credentialId: "2898741129BS",
  },
  {
    id: "fortinet-certified-associate",
    title: "Fortinet Certified Associate (FCA)",
    issuer: "IBM SkillsBuild · Fortinet",
    date: "Aug 2025",
    credentialId: "PLAN-3B9FFEDE788B",
  },
  {
    id: "hackerrank-sql-advanced",
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    date: "Sep 2024",
    credentialId: "8681805399c9",
    verifyUrl: "https://www.hackerrank.com/certificates/8681805399c9",
  },
  {
    id: "fcc-machine-learning-python",
    title: "Machine Learning with Python",
    issuer: "freeCodeCamp",
    date: "2024",
    credentialId: "bayusedana26",
    verifyUrl:
      "https://www.freecodecamp.org/certification/bayusedana26/machine-learning-with-python-v7",
  },
  {
    id: "fcc-data-analysis-python",
    title: "Data Analysis with Python",
    issuer: "freeCodeCamp",
    date: "2024",
    credentialId: "bayusedana26",
    verifyUrl:
      "https://www.freecodecamp.org/certification/bayusedana26/data-analysis-with-python-v7",
  },
];
