import React from 'react';
import type { PortfolioPayload } from '@/types/portfolio';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { CapabilitiesSection } from './CapabilitiesSection';
import { ProjectsSection } from './ProjectsSection';
import { ResearchPublicationsSection } from './ResearchPublicationsSection';
import { AboutEducationSection } from './AboutEducationSection';
import { ExperienceAchievementsSection } from './ExperienceAchievementsSection';
import { VentureCommunitySection } from './VentureCommunitySection';
import { SkillsSection } from './SkillsSection';
import { CvSection } from './CvSection';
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
        <CapabilitiesSection />
        <ProjectsSection projects={initialData.projects} />
        <ResearchPublicationsSection
          researchInterests={initialData.research_interests}
          publications={initialData.publications}
        />
        <AboutEducationSection
          profile={initialData.profile}
          education={initialData.education}
        />
        <ExperienceAchievementsSection
          experiences={initialData.experiences}
          achievements={initialData.achievements}
        />
        <VentureCommunitySection venture={initialData.venture} />
        <SkillsSection skills={initialData.skills} />
        <CvSection
          profile={initialData.profile}
          education={initialData.education}
          experiences={initialData.experiences}
          projects={initialData.projects}
          publications={initialData.publications}
          achievements={initialData.achievements}
        />
        <ContactFooterSection profile={initialData.profile} />
      </main>
    </div>
  );
};
