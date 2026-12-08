import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "dashboard-jakarta",
    title: "Dashboard Monitoring Wilayah Jakarta",
    category: "Software Development",
    typeLabel: "Live App",
    description:
      "Interactive web dashboard aggregating operational indicators, demographic data, and district metrics across Jakarta, deployed in production on Vercel.",
    image: {
      src: "/images/projects/dashboard-jakarta.webp",
      width: 1400,
      height: 790,
      alt: "Dashboard Monitoring Wilayah Jakarta web application interface",
    },
    tags: ["React", "Web App", "Vercel", "Data Visualization", "Jakarta"],
    status: "Live Deployment",
    projectUrl: "https://dashboardmonitoringjakpus.vercel.app/",
    linkLabel: "Open Live App",
    caseStudy: {
      overview:
        "Interactive web dashboard aggregating operational indicators, demographic data, and district metrics across Jakarta, deployed in production on Vercel.",
      solution:
        "Built a browser-based monitoring dashboard in React and deployed it on Vercel so regional indicators and district metrics can be inspected in one interface.",
      technology: ["React", "Web App", "Vercel", "Data Visualization"],
      visuals: [
        {
          src: "/images/projects/dashboard-jakarta.webp",
          width: 1400,
          height: 790,
          alt: "Dashboard Monitoring Wilayah Jakarta interface overview",
        },
      ],
    },
  },
  {
    id: "colab-sentiment",
    title: "Sentiment Analysis Pipeline",
    category: "AI Applications",
    typeLabel: "Open Notebook",
    description:
      "Text sentiment classification model using Python, natural language text preprocessing, and machine learning algorithm benchmarking in Google Colab.",
    image: {
      src: "/images/projects/colab-sentiment.webp",
      width: 1400,
      height: 790,
      alt: "Sentiment Analysis Pipeline notebook running in Google Colab",
    },
    tags: ["Python", "NLP", "Machine Learning", "Google Colab", "Scikit-Learn"],
    status: "Open Source",
    projectUrl:
      "https://colab.research.google.com/drive/19OVfn0j1Zb-0D3srIEepJ361DYYeKwPV?usp=sharing",
    linkLabel: "Open Notebook",
  },
  {
    id: "colab-detect-count",
    title: "Object Detection & Counting",
    category: "AI Applications",
    typeLabel: "Open Notebook",
    description:
      "Deep learning computer vision implementation designed to detect visual objects and automatically count detected targets across imagery.",
    image: {
      src: "/images/projects/colab-detect-count.webp",
      width: 1400,
      height: 790,
      alt: "Object Detection and Counting computer vision notebook output",
    },
    tags: ["Computer Vision", "Deep Learning", "Python", "Google Colab", "TensorFlow"],
    status: "Open Source",
    projectUrl:
      "https://colab.research.google.com/drive/1qkRe7A5Ynan5lPLkMLgnSGdjZc4CK8af?usp=sharing",
    linkLabel: "Open Notebook",
  },
  {
    id: "colab-aerial",
    title: "Aerial View Object Detection",
    category: "AI Applications",
    typeLabel: "Open Notebook",
    description:
      "Object detection and target tracking on drone and aerial imagery using computer vision architectures within Google Colab.",
    image: {
      src: "/images/projects/colab-aerial.webp",
      width: 1400,
      height: 790,
      alt: "Aerial View Object Detection output on overhead drone imagery",
    },
    tags: ["Aerial Imagery", "Drone Detection", "Python", "Google Colab"],
    status: "Open Source",
    projectUrl:
      "https://colab.research.google.com/drive/1rGHdYzLWBv5hLjORNRLSRToiVvwHb9gM?usp=sharing",
    linkLabel: "Open Notebook",
  },
  {
    id: "tableau-vizzes",
    title: "Tableau Visualizations & Dashboards",
    category: "Data Analytics",
    typeLabel: "Data & BI",
    description:
      "Public portfolio of interactive dashboards, business metric indicators, and multidimensional data explorations published on Tableau Public.",
    image: {
      src: "/images/projects/tableau-vizzes.webp",
      width: 1400,
      height: 790,
      alt: "Bayu Sedana Tableau Public interactive visualizations gallery",
    },
    tags: ["Tableau", "BI Dashboard", "Data Storytelling", "KPI Metrics"],
    status: "Public Dashboards",
    projectUrl: "https://public.tableau.com/app/profile/bayusedana/vizzes",
    linkLabel: "Open Tableau Public",
  },
  {
    id: "indofun-guides",
    title: "Idle Dynasty Player Support & Guides Portal",
    category: "Technical Solutions",
    typeLabel: "Documentation",
    description:
      "Official documentation knowledgebase and interactive game guide portal assisting players with transaction flows, event mechanics, and gameplay.",
    image: {
      src: "/images/projects/indofun-guides.webp",
      width: 1400,
      height: 790,
      alt: "Idle Dynasty official player support and guides web portal",
    },
    tags: ["Technical Documentation", "Knowledgebase", "Gaming"],
    status: "Public Guide Portal",
    projectUrl: "https://idle.indofungames.com/guides",
    linkLabel: "Open Guide Portal",
    caseStudy: {
      overview:
        "Official documentation knowledgebase and interactive game guide portal assisting players with transaction flows, event mechanics, and gameplay.",
      problem:
        "Players needed a dependable reference for transaction flows, event mechanics, and gameplay.",
      solution:
        "Prepared and structured an accessible online guides portal covering payment and transaction walkthroughs, in-game event rules, and core gameplay reference material.",
      technology: ["Technical Documentation", "Knowledgebase", "Gaming"],
      visuals: [
        {
          src: "/images/projects/indofun-guides.webp",
          width: 1400,
          height: 790,
          alt: "Idle Dynasty player guides portal screenshot",
        },
      ],
    },
  },
  {
    id: "ashaedu-workshop",
    title: "Workshop AI: Konten Kreatif Guru Abad 21",
    category: "AI Applications",
    typeLabel: "Workshop",
    description:
      "Intensive generative AI workshop for educators co-organized with Asha Edukasi and Asosiasi AI Indonesia, covering lesson module creation and automated assessment.",
    image: {
      src: "/images/projects/ashaedu-workshop.webp",
      width: 1400,
      height: 790,
      alt: "AshaEdu generative AI workshop program page featuring Bayu Sedana",
    },
    tags: ["Generative AI", "Prompt Engineering", "Teacher Workshop", "AshaEdu"],
    status: "Speaker: Bayu Sedana",
    projectUrl:
      "https://www.ashaedu.id/programs/workshop-ai-gratis-membuat-konten-kreatif-dengan-ai-untuk-guru-abad-21-7922",
    linkLabel: "View Program",
  },
  {
    id: "house-of-pendowo",
    title: "House of Pendowo Web Portal",
    category: "Digital Products",
    typeLabel: "Live Website",
    description:
      "Digital business profile and services catalog portal engineered for House of Pendowo.",
    image: {
      src: "/images/projects/house-of-pendowo.webp",
      width: 1400,
      height: 790,
      alt: "House of Pendowo digital profile and services portal",
    },
    tags: ["Web Portal", "Digital Catalog", "Business Profile"],
    status: "Live Website",
    projectUrl: "https://sites.google.com/view/houseofpendowo/home?authuser=0",
    linkLabel: "Open Website",
  },
  {
    id: "shopeepay-june-2022",
    title: "ShopeePay Partnership Proposal: Media Barter Promo",
    category: "Digital Products",
    typeLabel: "Partnership",
    description:
      "Fintech integration and promotional campaign proposal with ShopeePay for new player acquisition in Idle Dynasty. Displays cover page only under NDA constraints.",
    image: {
      src: "/images/projects/shopeepay-june-2022.webp",
      width: 1200,
      height: 675,
      alt: "Cover page of ShopeePay Media Barter Promo partnership proposal",
    },
    tags: ["Fintech", "ShopeePay", "Partnership Deck", "Gaming"],
    status: "Confidential: cover page only",
    confidential: true,
  },
  {
    id: "shopeepay-feb-2022",
    title: "ShopeePay x Google Play Festival Partnership",
    category: "Digital Products",
    typeLabel: "Partnership",
    description:
      "Promotional partnership planning with ShopeePay during the Google Play Festival. Displays cover page only under NDA boundaries.",
    image: {
      src: "/images/projects/shopeepay-feb-2022.webp",
      width: 1200,
      height: 675,
      alt: "Cover page of ShopeePay and Google Play Festival partnership deck",
    },
    tags: ["Google Play", "Fintech Promo", "ShopeePay", "Payment Systems"],
    status: "Confidential: cover page only",
    confidential: true,
  },
];
