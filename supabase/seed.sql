-- ==============================================================================
-- Ayuob Adan Abdi — Master Profile Seed Data for Supabase
-- Run after supabase/schema.sql
-- ==============================================================================

-- 1. Profile
INSERT INTO public.profile (
  id, full_name, monogram, headline, tagline,
  country, birth_place, birth_year, current_location,
  profession, university, faculty, department, campus, enrollment_date,
  primary_language, english_proficiency,
  short_bio, extended_bio, career_vision,
  personal_email, company_email, github_url, huggingface_url, company_url,
  availability_badge
) VALUES (
  'main',
  'Ayuob Adan Abdi',
  'AA',
  'Software Developer · AI/ML Enthusiast · Researcher · Entrepreneur',
  'Building intelligent software, Somali language AI, and technology opportunities for Somalia and Africa.',
  'Somalia',
  'Mogadishu, Somalia',
  2003,
  'Baidoa, Somalia',
  'IT Student, Software Developer, AI/ML Practitioner',
  'Zamzam University of Science and Technology',
  'Faculty of Computer Science',
  'Department of Information Technology',
  'Baidoa Campus',
  '20 September 2023',
  'Somali',
  'B2',
  'Ayuob Adan Abdi is a Somali Information Technology student, software developer, AI/ML enthusiast, and technology entrepreneur studying at Zamzam University of Science and Technology, Baidoa Campus. Passionate about Artificial Intelligence, Machine Learning, Natural Language Processing, software engineering, and Somali-language speech technology, he is the founder of JSOM TECH and actively contributes to ICT education and community-focused research in Somalia.',
  'Ayuob Adan Abdi is an emerging Somali technologist working at the intersection of software engineering, artificial intelligence, and scientific research. His journey grew from a deep fascination with computers and programming into building educational technology, school management SaaS platforms, climate-related AI systems, and Somali-language speech synthesis supporting both Maay and Maxaatiri varieties. Through JSOM TECH and his ICT teaching and research efforts, he is working toward a future where young African developers are not only consumers of technology, but researchers, creators, and builders of intelligent systems.',
  'To become an AI researcher and technology entrepreneur who develops intelligent systems, contributes to scientific research, advances Somali NLP and computational neuroscience, and builds sustainable technology products for Somalia and the wider African community.',
  'ayoubadamupdy@gmail.com',
  'info@jsomtech.com',
  'https://github.com/Ayoub2046',
  'https://huggingface.co/Ayoubadanabdi',
  'https://jsomtech.com',
  'Open to AI Research, Collaborations & Tech Ventures'
)
ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  headline = EXCLUDED.headline,
  short_bio = EXCLUDED.short_bio,
  extended_bio = EXCLUDED.extended_bio,
  updated_at = NOW();

-- 2. Projects
DELETE FROM public.projects;
INSERT INTO public.projects (
  slug, number_label, title, subtitle, category, status, summary, impact,
  highlights, technologies, github_url, live_url, huggingface_url, dataset_url, featured, sort_order
) VALUES
(
  'caawiyeai-somali-tts',
  '01',
  'CaawiyeAI – Somali Text-to-Speech',
  'Low-Resource Speech Synthesis for Maay & Maxaatiri',
  'Artificial Intelligence · NLP · Speech Technology',
  'Deployed',
  'A Somali-language Text-to-Speech initiative focused on generating natural, intelligible speech from written Somali text, addressing low-resource language representation across both Maay and Maxaatiri varieties.',
  'Advancing Somali language technology and improving accessibility to speech-based AI tools for Somali speakers.',
  '["Fine-tuned a dedicated Somali Text-to-Speech neural model", "Deployed open model weights on Hugging Face", "Focused on Maay and Maxaatiri Somali language varieties", "Contributed to open Somali speech and dataset curation via SomaliDatasets"]'::jsonb,
  '["Python", "PyTorch", "Hugging Face", "Somali TTS", "Speech Synthesis", "NLP"]'::jsonb,
  '',
  'https://huggingface.co/SomaliDatasets',
  'https://huggingface.co/Ayoubadanabdi/SOMALITTS',
  'https://huggingface.co/datasets/SomaliDatasets/somali-tts',
  true, 1
),
(
  'ai-climate-risk-prediction',
  '02',
  'AI-Driven Climate Risk Prediction System',
  'Machine Learning Early-Warning System for Extreme Weather',
  'AI · Machine Learning · Climate Technology',
  'Prototype',
  'An AI-based forecasting platform exploring how ensemble machine learning and sequence modeling can predict extreme weather events including high temperatures, drought risks, and unpredictable rainfall.',
  'Exploring practical, data-driven climate-risk intelligence to help vulnerable communities anticipate extreme weather.',
  '["Integrated real-time meteorological telemetry via Open-Meteo API", "Benchmarked Random Forest, Gradient Boosting, and XGBoost pipelines", "Explored LSTM sequence models for multi-step weather forecasting", "Built an interactive decision-support interface in Streamlit"]'::jsonb,
  '["Python", "Streamlit", "Open-Meteo API", "Random Forest", "Gradient Boosting", "XGBoost", "LSTM"]'::jsonb,
  'https://github.com/Ayoub2046/Climent-Action-Change',
  '', '', '', true, 2
),
(
  'baidoa-digital-inclusion-research',
  '03',
  'Internet Connectivity & Digital Inclusion Research',
  'Empirical Academic Study Published in JETIR (July 2025)',
  'Academic Research · ICT · Digital Inclusion',
  'Published Research',
  'Academic investigation titled "Challenges of Internet Connectivity and Digital Inclusion in Baidoa, Somalia", examining structural connectivity barriers, access gaps, and pathways for regional digital development.',
  'Demonstrates evidence-based ICT research addressing real digital equity challenges in Baidoa, Somalia.',
  '["Published in the Journal of Emerging Technologies and Innovative Research (JETIR), July 2025", "Analyzed internet infrastructure barriers and access disparities", "Evaluated socio-technical obstacles to digital inclusion in Baidoa", "Proposed practical directions for inclusive local digital ecosystems"]'::jsonb,
  '["ICT Research", "Academic Writing", "Data Analysis", "Digital Inclusion", "Research Methodology"]'::jsonb,
  '', '', '', '', true, 3
),
(
  'e-madaaris-school-saas',
  '04',
  'E-MADAARIS – School Management SaaS',
  'Centralized Multi-School Digital Administration Platform',
  'EdTech · Full-Stack Development · SaaS',
  'In Development',
  'A comprehensive multi-school management SaaS built under JSOM TECH to modernize educational administration, uniting students, teachers, parents, academics, and finance in one cohesive platform.',
  'Making digital school management accessible, structured, and efficient for educational institutions across Somalia.',
  '["Student admission, registration, attendance, and examination grading modules", "School fees, financial tracking, timetables, library, and transport workflows", "Dedicated parent, student, teacher, and multi-school administrator portals", "Full-stack PostgreSQL + Supabase architecture with React and Node.js"]'::jsonb,
  '["React", "Node.js", "Supabase", "PostgreSQL", "Bootstrap", "Tailwind CSS"]'::jsonb,
  'https://github.com/Jsomtech/E-MADAARIS',
  '', '', '', true, 4
),
(
  'keydso-maanta-contributions',
  '05',
  'Keydso Maanta – Student Contributions Management',
  'Transparent Financial & Contribution Platform for ZUST Baidoa',
  'FinTech · EdTech · Web Applications',
  'Deployed',
  'A live progressive web platform engineered to manage university student contributions and transparent financial records at Zamzam University of Science and Technology (Baidoa Campus).',
  'Streamlining student class contribution tracking and finance accountability across university faculties.',
  '["Organized student records by class and university faculty", "Role-based finance manager dashboard and contribution audit tracking", "Real-time push notification alerts for contribution updates", "Deployed live on Vercel with Supabase backend"]'::jsonb,
  '["React", "Vite", "Supabase", "Vercel", "PWA"]'::jsonb,
  '',
  'https://contributions.zustbaidoa.net',
  '', '', true, 5
),
(
  'bloodbank-pro',
  '06',
  'BloodBank Pro',
  'Digital Blood Donation & Inventory Coordination Platform',
  'Health Technology · Software Development',
  'In Development',
  'A health-technology software initiative developed under JSOM TECH aimed at digitizing blood donation coordination, donor records, and blood bank operational workflows.',
  'Exploring digital health infrastructure to improve responsiveness in blood donation management.',
  '["Donor registration and blood-type availability tracking concepts", "Blood bank operational management workflows under JSOM TECH", "Designed for clear healthcare operator usability"]'::jsonb,
  '["React", "Node.js", "Supabase", "Tailwind CSS", "Bootstrap"]'::jsonb,
  '', '', '', '', true, 6
),
(
  'pulse-marketing-crm',
  '07',
  'Pulse Marketing CRM',
  'Customer & Marketing Relationship Suite',
  'Business Software · CRM',
  'In Development',
  'Customer and marketing relationship management software crafted to help growing businesses track leads, campaigns, and client communications.',
  'Supporting digital marketing and SME client workflows.',
  '["Pipeline and lead tracking workflows", "Campaign organization and customer follow-up reminders"]'::jsonb,
  '["React", "Node.js", "PostgreSQL", "Tailwind CSS"]'::jsonb,
  '', '', '', '', false, 7
),
(
  'baidoa-bedrock-academy-app',
  '08',
  'Baidoa Bedrock Academy Application',
  'ICT Training & Student Management Workflows',
  'EdTech · Web Application',
  'In Development',
  'An educational management application supporting student records, coursework workflows, and learning administration for ICT training programs.',
  'Enhancing digital operations for practical ICT education.',
  '["Student cohort tracking and course administration", "Streamlined instructor and learner workflows"]'::jsonb,
  '["React", "Supabase", "Tailwind CSS"]'::jsonb,
  '', '', '', '', false, 8
),
(
  'somali-talent-platform',
  '09',
  'Somali Talent Platform',
  'Showcase Ecosystem for Somali Builders & Skills',
  'Community Tech · Product Concept',
  'Concept',
  'A product concept designed to showcase Somali talent, verified technical skills, certificates, and live software projects to global opportunities.',
  'Connecting emerging Somali professionals with visibility, mentorship, and collaboration.',
  '["Skill profiles, verified certificates, and live project portfolios", "Community discovery for developers, designers, and researchers"]'::jsonb,
  '["Astro", "React", "Supabase", "Tailwind CSS"]'::jsonb,
  '', '', '', '', false, 9
),
(
  'jsom-tech-portfolio',
  '10',
  'JSOM TECH Company Platform',
  'Digital Solutions Agency Web Presence',
  'Web Engineering · Brand & Product',
  'Deployed',
  'The official company platform and project portfolio showcase for JSOM TECH, presenting services across web apps, EdTech SaaS, UI/UX design, and AI digital transformation.',
  'Serving as the digital front door for JSOM TECH clients and partners.',
  '["Brand identity aligned with JSOM TECH motto and mission", "Showcases digital services, software products, and client inquiries"]'::jsonb,
  '["React", "Tailwind CSS", "UI/UX", "Vercel"]'::jsonb,
  '', 'https://jsomtech.com', '', '', false, 10
);

-- 3. Experiences
DELETE FROM public.experiences;
INSERT INTO public.experiences (
  organization, role, period, location, type, description, highlights, website_url, slogan, sort_order
) VALUES
(
  'JSOM TECH',
  'Founder & Technology Lead',
  '2026 – Present',
  'Baidoa, Somalia',
  'Founder',
  'Founded JSOM TECH to engineer modern software products, AI-powered applications, school management SaaS systems, and digital transformation services for institutions and businesses.',
  '["Leading full-stack web & application engineering and SaaS architecture", "Directing E-MADAARIS school management and AI digital products", "Overseeing UI/UX, brand design, and digital transformation initiatives", "Championing the vision: Building the generation that builds Somalia"]'::jsonb,
  'https://jsomtech.com',
  'Howshaada Ku Aamin Jiil Dhisan!',
  1
),
(
  'Baidoa Bedrock ICT Campus',
  'ICT Instructor / Teacher',
  'Ongoing',
  'Baidoa, Somalia',
  'Teaching',
  'Teaching and mentoring students in Information and Communication Technology, helping young learners acquire practical digital literacy, programming foundations, and real-world technical fluency.',
  '["Delivering practical ICT instruction and hands-on lab guidance", "Mentoring aspiring developers and university students in technology", "Promoting computer literacy and applied digital problem-solving"]'::jsonb,
  '', '', 2
),
(
  'Zamzam University of Science and Technology',
  'Faculty of IT Student Representative',
  'University Tenure',
  'Baidoa Campus, Somalia',
  'Leadership',
  'Representing Information Technology students within the Faculty of Computer Science, facilitating constructive communication between the student body and faculty leadership.',
  '["Acting as liaison between IT students and faculty administration", "Advocating for academic initiatives, student projects, and tech collaboration", "Supporting campus-wide tech and contribution initiatives such as Keydso Maanta"]'::jsonb,
  '', '', 3
),
(
  'RecentTech / J-Tech Somalia',
  'Early Startup Initiative & Co-Builder',
  'Earlier Venture Experience',
  'Somalia',
  'Startup',
  'An early grassroots entrepreneurial journey launched without external funding or physical office infrastructure, teaching invaluable lessons in resilience, team leadership, and product focus.',
  '["Mobilized and collaborated with an early team of roughly 7–10 contributors", "Navigated resource constraints and adapted into a leaner core operation", "Laid the foundational entrepreneurial experience that informed JSOM TECH"]'::jsonb,
  '', '', 4
);

-- 4. Education
DELETE FROM public.education;
INSERT INTO public.education (
  institution, degree, faculty, location, period, status, coursework, learning_interests, sort_order
) VALUES
(
  'Zamzam University of Science and Technology',
  'Bachelor''s Studies in Information Technology',
  'Faculty of Computer Science · Department of Information Technology',
  'Baidoa Campus, Somalia',
  'September 2023 – Present',
  'Enrolled (20 Sep 2023)',
  '["Python for Data Science", "Digital Logic Design", "UX/UI Design"]'::jsonb,
  '["Artificial Intelligence", "Machine Learning", "Natural Language Processing", "Data Science", "Software Engineering", "Computational Neuroscience", "Research Methodologies"]'::jsonb,
  1
),
(
  'Al Qalam Primary & Secondary School',
  'Primary & Secondary Education',
  'General Academic Track',
  'Somalia',
  'Completed 2022 / 2023',
  'Completed',
  '["Mathematics & Sciences", "Foundational Computing & Literacy"]'::jsonb,
  '["Early interest in computers, programming, and digital technology"]'::jsonb,
  2
);

-- 5. Publications
DELETE FROM public.publications;
INSERT INTO public.publications (
  title, venue, published_date, status, abstract, research_areas, authors, doi, publication_url, volume_issue, sort_order
) VALUES
(
  'Challenges of Internet Connectivity and Digital Inclusion in Baidoa, Somalia',
  'Journal of Emerging Technologies and Innovative Research (JETIR)',
  'July 2025',
  'Published',
  'An academic study investigating the structural, technical, and socio-economic challenges affecting internet connectivity and digital inclusion in Baidoa, Somalia. The paper evaluates barriers to reliable internet access and outlines actionable perspectives for strengthening local ICT infrastructure and equitable digital participation.',
  '["ICT Infrastructure", "Internet Connectivity", "Digital Inclusion", "Digital Access", "Technological Development"]'::jsonb,
  'Ayuob Adan Abdi',
  '',
  '',
  'July 2025 (Add official URL/DOI via Admin Dashboard)',
  1
);

-- 6. Achievements
DELETE FROM public.achievements;
INSERT INTO public.achievements (
  title, badge, date_label, location, category, description, note, sort_order
) VALUES
(
  'Deep Learning Indaba 2026 – Nigeria',
  'International Participation',
  'August 2026',
  'Pan-Atlantic University · Lagos, Nigeria',
  'Conference',
  'Participated in the flagship Deep Learning Indaba 2026 at Pan-Atlantic University, representing Somalia and engaging with researchers, engineers, and leaders across the African AI ecosystem. Travel and accommodation were fully covered.',
  'Travel & accommodation funded',
  1
),
(
  'IndabaX Somalia 2025',
  'Winner',
  '2025',
  'Somalia',
  'Award',
  'Recognized as an IndabaX Somalia Winner 2025, celebrating excellence and contribution within Somalia''s growing Machine Learning and Artificial Intelligence community.',
  '',
  2
),
(
  'ZUST Hackathon – Climate Technology',
  'Stage 1 Qualifier',
  '2025',
  'Zamzam University · Baidoa',
  'Hackathon',
  'Competed with the AI-Driven Climate Risk Prediction System prototype, advancing through the first stage of the university climate-technology hackathon.',
  'AI Climate Tech Prototype',
  3
),
(
  'Deep Learning Indaba 2027 – Baobab',
  'Application & Community Focus',
  '11–16 July 2027',
  'South Africa',
  'Program',
  'Preparing research and community contributions centered on AI climate-risk prediction, Somali language technology, research methods, and knowledge-sharing workshops for students in Somalia. Also invited to test a volunteer application workflow.',
  'Status: Application / Volunteer Testing (pending final selection)',
  4
);

-- 7. Skills
DELETE FROM public.skills;
INSERT INTO public.skills (category, icon, skills, focus_note, sort_order) VALUES
('Programming Languages', 'terminal', '["Python", "JavaScript"]'::jsonb, 'Core languages for AI experiments, full-stack web apps, and data workflows', 1),
('Frontend Engineering', 'layout', '["React", "Astro", "Vite", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]'::jsonb, 'Responsive web architecture, interactive UIs, and component systems', 2),
('Backend & APIs', 'server', '["Node.js", "Express", "REST APIs"]'::jsonb, 'Server-side endpoints, SaaS backend logic, and serverless functions', 3),
('Databases & Cloud', 'database', '["PostgreSQL", "Supabase", "Vercel", "Git", "GitHub"]'::jsonb, 'Relational data modeling, auth, storage, and continuous deployment', 4),
('AI, ML & NLP', 'brain', '["Machine Learning", "Model Fine-Tuning", "Model Deployment", "Natural Language Processing", "Somali TTS"]'::jsonb, 'Low-resource speech synthesis and applied predictive modeling', 5),
('Data & AI Tooling', 'bar-chart', '["Hugging Face", "Streamlit", "Python for Data Science", "Open-Meteo API", "XGBoost / Random Forest"]'::jsonb, 'Dataset publishing, model hosting, and analytical prototypes', 6),
('Design & Product', 'palette', '["Figma", "UI/UX Design", "Adobe Photoshop", "Adobe Illustrator", "Canva", "SaaS Architecture"]'::jsonb, 'Brand systems, wireframing, visual design, and product craft', 7);

-- 8. Research Interests
DELETE FROM public.research_interests;
INSERT INTO public.research_interests (title, domain, description, sort_order) VALUES
('Somali Language AI & Low-Resource NLP', 'AI & NLP', 'Building datasets, tokenizers, and neural models for Somali, including Maay and Maxaatiri varieties.', 1),
('Speech Recognition & Speech Synthesis', 'AI & NLP', 'Fine-tuning natural Text-to-Speech (TTS) and Automatic Speech Recognition systems for underserved languages.', 2),
('Artificial Intelligence & Deep Learning', 'AI & NLP', 'Exploring modern neural architectures, representation learning, and practical AI deployment.', 3),
('Machine Learning & Predictive Analytics', 'AI & NLP', 'Applying supervised ensembles, gradient boosting, and time-series forecasting to real-world problems.', 4),
('Computational Neuroscience', 'Neuroscience & Cognition', 'Studying computational principles connecting biological neural circuits with artificial intelligence.', 5),
('Human Learning & Neural Information Processing', 'Neuroscience & Cognition', 'Investigating how biological cognition inspires more sample-efficient and robust intelligent systems.', 6),
('AI for Climate Change', 'Climate & Systems', 'Predicting extreme temperatures, drought risks, and rainfall variability to support resilient communities.', 7),
('Data Science & Scientific Methodology', 'Climate & Systems', 'Applying rigorous experimental design, empirical evaluation, and reproducible scientific research.', 8),
('Digital Inclusion & Technology Development', 'Digital Inclusion', 'Researching internet connectivity barriers and socio-technical pathways for African digital empowerment.', 9);

-- 9. Venture & Community Impact
INSERT INTO public.ventures (
  id, name, role, founded, headquarters, website, email, industry, slogan, vision, summary,
  services, earlier_journey_title, earlier_journey_story, community_impact, career_goals
) VALUES (
  'jsom-tech',
  'JSOM TECH',
  'Founder & Technology Lead',
  '2026',
  'Baidoa, Somalia',
  'https://jsomtech.com',
  'info@jsomtech.com',
  'Technology & Digital Solutions',
  'Howshaada Ku Aamin Jiil Dhisan!',
  'Building the generation that builds Somalia.',
  'JSOM TECH is a Baidoa-based technology initiative founded by Ayuob Adan Abdi to deliver software products, school management SaaS, AI-powered applications, UI/UX brand systems, and digital transformation services for institutions, startups, and organizations.',
  '["Web & Application Development", "School Management Systems (E-MADAARIS)", "AI-Powered Applications & Digital Solutions", "UI/UX & Brand Design", "Digital Transformation", "Social Media Marketing"]'::jsonb,
  'Earlier Entrepreneurial Foundation — RecentTech / J-Tech Somalia',
  'Before launching JSOM TECH, Ayuob built early startup experience through RecentTech / J-Tech Somalia — an initiative started without external funding or formal office infrastructure. Collaborating initially with a group of 7–10 contributors before transitioning to a smaller focused core provided hands-on lessons in leadership, scope discipline, and resilient execution.',
  '["Teaching practical ICT skills at Baidoa Bedrock ICT Campus", "Supporting Somali youth in acquiring real-world computer and programming capabilities", "Active participation in African AI/ML communities including IndabaX Somalia and Deep Learning Indaba", "Encouraging university students to explore scientific research and Somali-language AI", "Planning hands-on AI & Machine Learning workshops for students and young developers in Baidoa and across Somalia via JSOM TECH"]'::jsonb,
  '["Become an accomplished AI/ML researcher publishing impactful scientific papers", "Advance Somali NLP and speech synthesis across Maay and Maxaatiri varieties", "Explore computational neuroscience and biologically inspired intelligence", "Grow JSOM TECH into a sustainable technology company building SaaS for African markets", "Mentor and educate the next generation of Somali developers and researchers", "Contribute meaningfully to the pan-African AI research ecosystem"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  summary = EXCLUDED.summary,
  updated_at = NOW();
