import { Partner } from "@/types";

export const partners: Partner[] = [
  // Employers (3 official full-time roles)
  {
    id: "asosiasi-ai-indonesia",
    name: "Asosiasi AI Indonesia",
    relationship: "employer",
    context: "Instructor & Assessor, since Jul 2026",
    logo: {
      src: "/images/organizations/asosiasi-ai.webp",
      width: 626,
      height: 160,
    },
    iconLogo: {
      src: "/images/organizations/asosiasi-ai-icon.webp",
      width: 160,
      height: 160,
    },
  },
  {
    id: "indofun",
    name: "PT Indofun Digital Technology",
    relationship: "employer",
    context: "Business Support & Analytics, 2021 - 2022",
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

  // Training partners (2)
  {
    id: "belajarlagi",
    name: "Belajarlagi",
    relationship: "training-partner",
    context: "Data analysis & Python mentoring",
    logo: {
      src: "/images/organizations/belajarlagi.webp",
      width: 586,
      height: 136,
    },
  },
  {
    id: "itstep-academy",
    name: "ITSTEP Academy",
    relationship: "training-partner",
    context: "Python & technical mentorship",
    logo: {
      src: "/images/organizations/itstep-academy.webp",
      width: 160,
      height: 160,
    },
  },

  // Industry collaborations (2)
  {
    id: "shopeepay",
    name: "ShopeePay",
    relationship: "industry-collaboration",
    context: "Payment integration & promo campaigns at Indofun",
    logo: {
      src: "/images/organizations/shopeepay.webp",
      width: 160,
      height: 160,
    },
  },
  {
    id: "dana",
    name: "DANA",
    relationship: "industry-collaboration",
    context: "Payment gateway integration at Indofun",
    logo: {
      src: "/images/organizations/dana.webp",
      width: 540,
      height: 158,
    },
  },

  // Institutional engagements (Top 5 featured in card + additional in marquee & summary)
  {
    id: "bank-indonesia",
    name: "Bank Indonesia",
    relationship: "institutional-engagement",
    context: "Pusat, Jawa Timur, Sulsel, Semarang & Banten",
    featuredTop: true,
    logo: {
      src: "/images/organizations/bank-indonesia.webp",
      width: 505,
      height: 160,
    },
    iconLogo: {
      src: "/images/organizations/bank-indonesia-icon.webp",
      width: 160,
      height: 160,
    },
  },
  {
    id: "binus-university",
    name: "BINUS University",
    relationship: "institutional-engagement",
    context: "BINUS Online Learning, Machine Learning",
    featuredTop: true,
    logo: {
      src: "/images/organizations/binus.svg",
      width: 255,
      height: 152,
    },
  },
  {
    id: "universitas-trisakti",
    name: "Universitas Trisakti",
    relationship: "institutional-engagement",
    context: "Business Data Analytics",
    featuredTop: true,
    logo: {
      src: "/images/organizations/trisakti.svg",
      width: 288,
      height: 253,
    },
  },
  {
    id: "unika-atma-jaya",
    name: "Unika Atma Jaya",
    relationship: "institutional-engagement",
    context: "Applied AI & technology training",
    featuredTop: true,
    logo: {
      src: "/images/organizations/unika-atma-jaya.webp",
      width: 401,
      height: 135,
    },
  },
  {
    id: "pusdiklat-tni",
    name: "Pusdiklat TNI",
    relationship: "institutional-engagement",
    context: "IT analytics & technical training",
    featuredTop: true,
    logo: {
      src: "/images/organizations/tni.svg",
      width: 300,
      height: 300,
    },
  },
  {
    id: "universitas-ciputra",
    name: "Universitas Ciputra Surabaya",
    relationship: "institutional-engagement",
    context: "AI & digital innovation session",
    featuredTop: false,
    logo: {
      src: "/images/organizations/universitas-ciputra.webp",
      width: 188,
      height: 160,
    },
  },
  {
    id: "universitas-terbuka",
    name: "Universitas Terbuka",
    relationship: "institutional-engagement",
    context: "Data literacy & AI training",
    featuredTop: false,
    logo: {
      src: "/images/organizations/universitas-terbuka.svg",
      width: 300,
      height: 241,
    },
  },
  {
    id: "dana-pensiun",
    name: "Dana Pensiun",
    relationship: "institutional-engagement",
    context: "AI workflow training (Bank Sulselbar, Bank Papua & UMI)",
    featuredTop: false,
  },
  {
    id: "untag-samarinda",
    name: "UNTAG Samarinda",
    relationship: "institutional-engagement",
    context: "Student competency assessment",
    featuredTop: false,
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
    context: "AI workshop for educators",
    featuredTop: false,
    logo: {
      src: "/images/organizations/ashaedu.webp",
      width: 157,
      height: 160,
    },
  },
];
