import { Profile } from "@/types";

export const profile: Profile = {
  name: "Bayu Sedana",
  title: "Software Engineer · Product Thinker · AI Specialist",
  headline: "Building with technology.",
  headlineHighlight: "Thinking with AI.",
  supportingCopy:
    "I build digital solutions, explore emerging technologies, and turn AI into practical applications that solve real-world problems.",
  tagline: "Work smart with AI.",
  location: "Indonesia",
  availability: {
    show: true,
    label: "Open to new collaborations",
  },
  portrait: {
    src: "/images/profile/bayu-sedana.webp",
    width: 768,
    height: 1344,
    alt: "Portrait of Bayu Sedana in a dark suit and blue tie",
  },
  about: {
    statement:
      "I work at the intersection of software engineering, product development, and artificial intelligence.",
    approach:
      "My approach is simple: understand the problem first, choose the right technology, and build solutions that create meaningful impact.",
    summary:
      "Working in technology since 2021 across backend software engineering, business support, independent consulting, and technical training. Currently an Instructor and Assessor at Asosiasi AI Indonesia, helping organizations, universities, and working professionals put data and AI tools to practical use.",
    pillars: [
      {
        number: "01",
        title: "Software Engineering",
        detail:
          "Developing backend REST APIs, web applications, database queries, and payment or system integrations with Node.js, Python, and SQL.",
      },
      {
        number: "02",
        title: "Product & Problem Solving",
        detail:
          "Working with stakeholders, MSMEs, and cross-functional teams to analyze business requirements, weigh technical trade-offs, and deliver usable products.",
      },
      {
        number: "03",
        title: "Applied Artificial Intelligence",
        detail:
          "Building practical machine learning, computer vision, and generative AI workflows alongside hands-on training and competency assessment.",
      },
    ],
  },
  contacts: {
    whatsapp: "https://wa.me/6281369075494",
    email: "bayusedana26@gmail.com",
    linkedin: "https://www.linkedin.com/in/bayusedana/",
    github: "https://github.com/bayusedana26",
    medium: "https://medium.com/@bayusedana26",
    tableau: "https://public.tableau.com/app/profile/bayusedana/vizzes",
  },
};
