import React from 'react';
import type { PortfolioPayload } from '@/types/portfolio';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { AboutEducationSection } from './AboutEducationSection';
import { ProjectsSection } from './ProjectsSection';
import { ResearchPublicationsSection } from './ResearchPublicationsSection';
import { ExperienceAchievementsSection } from './ExperienceAchievementsSection';
import { VentureCommunitySection } from './VentureCommunitySection';
import { SkillsSection } from './SkillsSection';
import { ContactFooterSection } from './ContactFooterSection';

interface PortfolioAppProps {
  initialData: PortfolioPayload;
}

export const PortfolioApp: React.FC<PortfolioAppProps> = ({ initialData }) => {
  return (
    <div className="min-h-screen theme-page">
      <Navbar profile={initialData.profile} />
      <main>
        <HeroSection
          profile={initialData.profile}
          projectCount={initialData.projects.length}
          publicationCount={initialData.publications.length}
        />
        <AboutEducationSection
          profile={initialData.profile}
          education={initialData.education}
        />
        <ProjectsSection projects={initialData.projects} />
        <ResearchPublicationsSection
          researchInterests={initialData.research_interests}
          publications={initialData.publications}
        />
        <ExperienceAchievementsSection
          experiences={initialData.experiences}
          achievements={initialData.achievements}
        />
        <VentureCommunitySection venture={initialData.venture} />
        <SkillsSection skills={initialData.skills} />
        <ContactFooterSection profile={initialData.profile} />
      </main>
    </div>
  );
};
