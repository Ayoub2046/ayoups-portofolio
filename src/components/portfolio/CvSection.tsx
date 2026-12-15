import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  FileDown,
  FileText,
  GraduationCap,
  Mail,
  Printer,
} from 'lucide-react';
import type {
  AchievementItem,
  EducationItem,
  ExperienceItem,
  ProfileData,
  PublicationItem,
} from '@/types/portfolio';

interface CvSectionProps {
  profile: ProfileData;
  education: EducationItem[];
  experiences: ExperienceItem[];
  publications: PublicationItem[];
  achievements: AchievementItem[];
}

export const CvSection: React.FC<CvSectionProps> = ({
  profile,
  education,
  experiences,
  publications,
  achievements,
}) => {
  const isPdfLink = Boolean(profile.cv_url && /\.pdf(\?|$)/i.test(profile.cv_url));

  return (
    <section id="cv" className="theme-section py-24 sm:py-28 relative border-b theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full theme-chip text-[11px] font-mono uppercase tracking-widest theme-accent font-semibold">
              Curriculum Vitae
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold theme-ink-1 mt-3">
              Resume &amp; Academic <span className="cs-gradient-text">CV</span>
            </h2>
            <p className="theme-ink-2 mt-3 text-sm sm:text-base leading-relaxed">
              A structured summary of education, AI/ML research, software leadership, and honors —
              ready for academic applications, fellowships, and engineering collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {profile.cv_url ? (
              <>
                <a
                  href={profile.cv_url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold btn-brand"
                >
                  <FileDown className="w-4 h-4" />
                  Download CV (PDF)
                </a>
                <a
                  href={profile.cv_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold btn-secondary-cs"
                >
                  Open Full View
                  <ExternalLink className="w-4 h-4" />
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold btn-brand cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save CV as PDF
                </button>
                <a
                  href={`mailto:${profile.personal_email}?subject=${encodeURIComponent(
                    'CV Request — Ayuob Adan Abdi'
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold btn-secondary-cs"
                >
                  <Mail className="w-4 h-4" />
                  Request PDF Copy
                </a>
              </>
            )}
          </div>
        </motion.div>

        {/* 2-Column CV Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Structured Live CV Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 cs-card rounded-2xl p-7 sm:p-9 space-y-7"
          >
            {/* Header Identity */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b theme-border">
              <div>
                <h3 className="text-2xl font-display font-bold theme-ink-1">{profile.full_name}</h3>
                <p className="text-xs font-mono theme-accent mt-1">{profile.headline}</p>
                <p className="text-xs theme-ink-3 mt-1">
                  {profile.current_location} · {profile.personal_email} · {profile.primary_language}{' '}
                  (Native) · English ({profile.english_proficiency})
                </p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-[#6027ff]/15 text-[#6027ff] text-xs font-mono font-semibold">
                CV OVERVIEW
              </span>
            </div>

            {/* Education Summary */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider theme-accent font-semibold">
                <GraduationCap className="w-4 h-4" /> Education
              </div>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <div>
                      <div className="text-sm font-bold theme-ink-1">{edu.institution}</div>
                      <div className="text-xs theme-ink-2">{edu.degree}</div>
                    </div>
                    <span className="text-xs font-mono theme-ink-3 shrink-0">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Summary */}
            <div className="space-y-3 pt-5 border-t theme-border">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider theme-accent font-semibold">
                <Briefcase className="w-4 h-4" /> Leadership &amp; Experience
              </div>
              <div className="space-y-3">
                {experiences.slice(0, 4).map((exp) => (
                  <div
                    key={exp.id}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <div>
                      <div className="text-sm font-bold theme-ink-1">
                        {exp.role}{' '}
                        <span className="font-normal theme-ink-2">— {exp.organization}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono theme-ink-3 shrink-0">{exp.period}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Publications & Recognition */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t theme-border">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider theme-accent font-semibold">
                  <BookOpen className="w-4 h-4" /> Publications
                </div>
                {publications.map((p) => (
                  <div key={p.id} className="text-xs theme-ink-2 leading-relaxed">
                    <strong className="theme-ink-1 block">{p.title}</strong>
                    <span className="theme-ink-3">
                      {p.venue} ({p.published_date})
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider theme-accent font-semibold">
                  <Award className="w-4 h-4" /> Key Honors
                </div>
                <ul className="space-y-1.5 text-xs theme-ink-2">
                  {achievements.slice(0, 3).map((a) => (
                    <li key={a.id} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#6027ff] shrink-0" />
                      <span>
                        <strong className="theme-ink-1">{a.title}</strong> ({a.badge})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right: Live PDF Viewer / Document Download Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 cs-window rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="px-5 py-4 border-b border-[#eef0f4]/10 flex items-center justify-between gap-3 bg-[#070312]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#eef0f4]">
                <FileText className="w-4 h-4 text-[#a78bfa]" />
                <span>Ayuob_Adan_Abdi_CV.pdf</span>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#6027ff] text-[#eef0f4]">
                {profile.cv_url ? 'PDF AVAILABLE' : 'SUMMARY READY'}
              </span>
            </div>

            {isPdfLink && profile.cv_url ? (
              <div className="h-[430px] w-full bg-[#0d0720]">
                <iframe
                  src={`${profile.cv_url}#toolbar=0&navpanes=0`}
                  title={`${profile.full_name} Curriculum Vitae PDF`}
                  className="w-full h-full border-0"
                />
              </div>
            ) : (
              <div className="p-8 sm:p-10 flex-1 flex flex-col items-center justify-center text-center space-y-5 min-h-[360px]">
                <div className="w-20 h-20 rounded-2xl bg-[#6027ff]/20 border border-[#6027ff]/50 flex items-center justify-center text-[#a78bfa] shadow-[0_0_45px_rgba(96,39,255,0.4)]">
                  <FileText className="w-9 h-9" />
                </div>
                <div className="space-y-2 max-w-xs">
                  <h3 className="text-lg font-display font-bold text-[#eef0f4]">
                    {profile.cv_url
                      ? 'Official Curriculum Vitae Ready'
                      : 'Complete Academic & Technical CV'}
                  </h3>
                  <p className="text-xs text-[#eef0f4]/65 leading-relaxed">
                    {profile.cv_url
                      ? 'Click below to view or download the latest verified Curriculum Vitae document.'
                      : 'Print or save a clean copy directly from this portfolio, or email Ayuob for the latest formal PDF.'}
                  </p>
                </div>

                {profile.cv_url ? (
                  <a
                    href={profile.cv_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold btn-brand"
                  >
                    <FileDown className="w-4 h-4" />
                    Download Full CV
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold btn-brand cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    Save Portfolio CV as PDF
                  </button>
                )}
              </div>
            )}

            <div className="px-5 py-3.5 border-t border-[#eef0f4]/10 bg-[#070312] flex items-center justify-between text-[11px] font-mono text-[#eef0f4]/55">
              <span>{profile.university.split(' ')[0]} · Computer Science</span>
              <span>{profile.current_location}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
