import { Partner } from "@/types";

export const partners: Partner[] = [
  // Employers
  {
    id: "asosiasi-ai-indonesia",
    name: "Asosiasi AI Indonesia",
    relationship: "employer",
    context: "Instructor and Assessor, since 2026",
    logo: {
      src: "/images/organizations/asosiasi-ai.webp",
      width: 626,
      height: 160,
    },
  },
  {
    id: "indofun",
    name: "PT Indofun Digital Technology",
    relationship: "employer",
    context: "Business Support and Analytics, 2021 - 2022",
    logo: {
      src: "/images/organizations/indofun.webp",
      width: 160,
      height: 160,
    },
  },
  {
    id: "glints",
    name: "PT Glints Indonesia Group",
    relationship: "employer",
    context: "Software Engineer Trainee, 2021",
    logo: {
      src: "/images/organizations/glints.webp",
      width: 210,
      height: 160,
    },
  },

  // Training partners
  {
    id: "belajarlagi",
    name: "Belajarlagi",
    relationship: "training-partner",
    context: "Data analysis and Python mentoring",
  },
  {
    id: "myskill",
    name: "MySkill",
    relationship: "training-partner",
    context: "Data analysis and Python mentoring",
  },
  {
    id: "itstep-academy",
    name: "ITSTEP Academy",
    relationship: "training-partner",
    context: "Data analysis and Python mentoring",
  },

  // Institutional engagements
  {
    id: "bank-indonesia",
    name: "Bank Indonesia",
    relationship: "institutional-engagement",
    context: "AI and data training, KPw Jawa Timur and head office",
    logo: {
      src: "/images/organizations/bank-indonesia.webp",
      width: 505,
      height: 160,
    },
  },
  {
    id: "genbi-sulsel",
    name: "GenBI Bank Indonesia Sulsel",
    relationship: "institutional-engagement",
    context: "Data Analyst BNSP coaching",
  },
  {
    id: "binus-university",
    name: "BINUS University",
    relationship: "institutional-engagement",
    context: "BINUS Online Learning, machine learning",
    logo: {
      src: "/images/organizations/binus.svg",
      width: 255,
      height: 152,
    },
  },
  {
    id: "universitas-terbuka",
    name: "Universitas Terbuka",
    relationship: "institutional-engagement",
    context: "Data literacy and AI training",
    logo: {
      src: "/images/organizations/universitas-terbuka.svg",
      width: 300,
      height: 241,
    },
  },
  {
    id: "universitas-trisakti",
    name: "Universitas Trisakti",
    relationship: "institutional-engagement",
    context: "Business data analytics",
    logo: {
      src: "/images/organizations/trisakti.svg",
      width: 288,
      height: 253,
    },
  },
  {
    id: "universitas-jember",
    name: "Universitas Jember",
    relationship: "institutional-engagement",
    context: "Machine learning session",
    needsVerification: true,
  },
  {
    id: "pusdiklat-tni",
    name: "Pusdiklat TNI",
    relationship: "institutional-engagement",
    context: "IT analytics and technical training",
    logo: {
      src: "/images/organizations/tni.svg",
      width: 300,
      height: 300,
    },
  },
  {
    id: "dana-pensiun",
    name: "Dana Pensiun",
    relationship: "institutional-engagement",
    context:
      "AI workflow automation training for Dana Pensiun Bank Sulselbar, Bank Papua, and UMI",
  },
  {
    id: "untag-samarinda",
    name: "UNTAG Samarinda",
    relationship: "institutional-engagement",
    context: "Student competency assessment",
    logo: {
      src: "/images/organizations/untag-samarinda.webp",
      width: 165,
      height: 160,
    },
  },
  {
    id: "ashaedu",
    name: "AshaEdu",
    relationship: "institutional-engagement",
    context: "AI workshop for educators, with Asosiasi AI Indonesia",
    logo: {
      src: "/images/organizations/ashaedu.webp",
      width: 157,
      height: 160,
    },
  },

  // Industry collaborations
  {
    id: "shopeepay",
    name: "ShopeePay",
    relationship: "industry-collaboration",
    context: "Payment integration and promo partnerships at Indofun",
  },
  {
    id: "dana",
    name: "DANA",
    relationship: "industry-collaboration",
    context: "Payment integration at Indofun",
  },
];
