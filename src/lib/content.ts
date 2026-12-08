import { profile } from "@/data/profile";
import { partners } from "@/data/partners";
import { expertiseGroups, tools } from "@/data/expertise";
import { projects } from "@/data/projects";
import { experiences, education, certifications } from "@/data/experience";
import { galleryItems } from "@/data/gallery";
import {
  Certification,
  Education,
  ExperienceItem,
  ExpertiseGroup,
  GalleryItem,
  Partner,
  Profile,
  Project,
  ToolItem,
} from "@/types";

// Data access seam so local modules can later be swapped for Supabase Storage or a CMS.

export function getProfile(): Profile {
  return profile;
}

export function getPartners(): Partner[] {
  return partners;
}

export function getExpertise(): ExpertiseGroup[] {
  return expertiseGroups;
}

export function getTools(): ToolItem[] {
  return tools;
}

export function getProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.id === slug);
}

export function getExperience(): ExperienceItem[] {
  return experiences;
}

export function getEducation(): Education[] {
  return education;
}

export function getCertifications(): Certification[] {
  return certifications;
}

export function getGalleryItems(): GalleryItem[] {
  return galleryItems;
}
