import React from "react";
import {
  AboutExpertise,
  Contact,
  Experience,
  Gallery,
  Hero,
  Partners,
  Work,
} from "@/components/sections";
import {
  getCertifications,
  getEducation,
  getExperience,
  getExpertise,
  getGalleryItems,
  getPartners,
  getProfile,
  getProjects,
  getTools,
} from "@/lib/content";

export default function HomePage() {
  const profile = getProfile();
  const partners = getPartners();
  const expertiseGroups = getExpertise();
  const tools = getTools();
  const projects = getProjects();
  const experiences = getExperience();
  const education = getEducation();
  const certifications = getCertifications();
  const galleryItems = getGalleryItems();

  return (
    <>
      <Hero profile={profile} />
      <Partners partners={partners} />
      <AboutExpertise
        profile={profile}
        groups={expertiseGroups}
        tools={tools}
      />
      <Work projects={projects} />
      <Experience
        experiences={experiences}
        education={education}
        certifications={certifications}
      />
      <Gallery items={galleryItems} />
      <Contact contacts={profile.contacts} />
    </>
  );
}
