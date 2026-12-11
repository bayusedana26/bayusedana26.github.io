export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt?: string;
};

export type ProfilePillar = {
  number: string;
  title: string;
  detail: string;
};

export type ProfileContacts = {
  whatsapp: string;
  email: string;
  linkedin: string;
  github: string;
  medium: string;
  tableau: string;
};

export type Profile = {
  name: string;
  title: string;
  headline: string;
  headlineHighlight: string;
  supportingCopy: string;
  tagline: string;
  location: string;
  availability: {
    show: boolean;
    label: string;
  };
  portrait: ImageAsset;
  about: {
    statement: string;
    approach: string;
    summary: string;
    pillars: ProfilePillar[];
  };
  contacts: ProfileContacts;
};

export type PartnerRelationship =
  | "employer"
  | "training-partner"
  | "institutional-engagement"
  | "industry-collaboration";

export type Partner = {
  id: string;
  name: string;
  relationship: PartnerRelationship;
  context: string;
  logo?: ImageAsset;
  iconLogo?: ImageAsset;
  featuredTop?: boolean;
};

export type ExpertiseItem = {
  name: string;
  evidence: string;
  confirmed: boolean;
};

export type ExpertiseGroup = {
  id: string;
  title: string;
  summary: string;
  items: ExpertiseItem[];
};

export type ToolItem = {
  name: string;
  icon?: string;
  group: "engineering" | "ai-data";
};

export type ProjectCategory =
  | "Software Development"
  | "AI Applications"
  | "Data Analytics"
  | "Automation"
  | "Digital Products"
  | "Technical Solutions";

export type CaseStudy = {
  overview?: string;
  problem?: string;
  approach?: string;
  solution?: string;
  technology?: string[];
  outcome?: string;
  visuals?: ImageAsset[];
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  typeLabel: string;
  description: string;
  image: ImageAsset;
  tags: string[];
  status?: string;
  projectUrl?: string;
  githubUrl?: string;
  linkLabel?: string;
  confidential?: boolean;
  caseStudy?: CaseStudy;
};

export type StackItem = {
  name: string;
  icon?: string;
};

export type ExperienceItem = {
  id: string;
  organization: string;
  logo?: ImageAsset;
  role: string;
  start: string;
  end: string;
  current: boolean;
  employmentType: "Full-Time" | "Freelance";
  summary: string;
  responsibilities: string[];
  achievements: string[];
  techStack: StackItem[];
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa?: string;
  logo?: ImageAsset;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image: ImageAsset;
};

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  date?: string;
  organization?: string;
  location?: string;
  width?: number;
  height?: number;
  crop?: "tall" | "square";
};
