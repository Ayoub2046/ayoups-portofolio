export type ProjectStatus =
  | 'Deployed'
  | 'Prototype'
  | 'In Development'
  | 'Published Research'
  | 'Concept';

export interface ProfileData {
  id: string;
  full_name: string;
  monogram: string;
  headline: string;
  tagline: string;
  country: string;
  birth_place: string;
  birth_year: number;
  current_location: string;
  profession: string;
  university: string;
  faculty: string;
  department: string;
  campus: string;
  enrollment_date: string;
  primary_language: string;
  english_proficiency: string;
  short_bio: string;
  extended_bio: string;
  career_vision: string;
  personal_email: string;
  company_email: string;
  github_url: string;
  huggingface_url: string;
  company_url: string;
  linkedin_url?: string;
  x_url?: string;
  cv_url?: string;
  avatar_url?: string;
  availability_badge: string;
  updated_at?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  number_label: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  impact: string;
  highlights: string[];
  technologies: string[];
  github_url?: string;
  live_url?: string;
  huggingface_url?: string;
  dataset_url?: string;
  image_url?: string;
  featured: boolean;
  sort_order: number;
  created_at?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: 'Founder' | 'Teaching' | 'Leadership' | 'Startup' | 'Engineering';
  description: string;
  highlights: string[];
  website_url?: string;
  slogan?: string;
  sort_order: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  faculty?: string;
  location: string;
  period: string;
  status: string;
  coursework: string[];
  learning_interests: string[];
  sort_order: number;
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  published_date: string;
  status: string;
  abstract: string;
  research_areas: string[];
  authors: string;
  doi?: string;
  publication_url?: string;
  volume_issue?: string;
  sort_order: number;
}

export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  date_label: string;
  location: string;
  category: 'Conference' | 'Award' | 'Hackathon' | 'Program';
  description: string;
  note?: string;
  sort_order: number;
}

export interface SkillGroup {
  id: string;
  category: string;
  icon: string;
  skills: string[];
  focus_note?: string;
  sort_order: number;
}

export interface ResearchInterestItem {
  id: string;
  title: string;
  domain: 'AI & NLP' | 'Neuroscience & Cognition' | 'Climate & Systems' | 'Digital Inclusion';
  description: string;
  sort_order: number;
}

export interface VentureInfo {
  id: string;
  name: string;
  role: string;
  founded: string;
  headquarters: string;
  website: string;
  email: string;
  industry: string;
  slogan: string;
  vision: string;
  summary: string;
  services: string[];
  earlier_journey_title: string;
  earlier_journey_story: string;
  community_impact: string[];
  career_goals: string[];
}

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface PortfolioPayload {
  profile: ProfileData;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  achievements: AchievementItem[];
  skills: SkillGroup[];
  research_interests: ResearchInterestItem[];
  venture: VentureInfo;
  meta: {
    dataSource: 'supabase' | 'local-file' | 'seed';
    unreadMessages?: number;
  };
}
