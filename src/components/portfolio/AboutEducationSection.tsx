import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import type { EducationItem, ProfileData } from '@/types/portfolio';

interface AboutEducationSectionProps {
  profile: ProfileData;
  education: EducationItem[];
}

export const AboutEducationSection: React.FC<AboutEducationSectionProps> = ({
  profile,
  education,
}) => {
  const [bioTab, setBioTab] = useState<'short' | 'extended'>('short');

  const dossier = [
    { label: 'Full Name', value: profile.full_name },
    { label: 'Origin', value: `${profile.birth_place} · b. ${profile.birth_year}` },
    { label: 'Current Base', value: profile.current_location },
    { label: 'University', value: profile.university },
    { label: 'Faculty & Dept', value: `${profile.faculty} · ${profile.department}` },
    { label: 'Campus & Enrollment', value: `${profile.campus} · ${profile.enrollment_date}` },
    {
      label: 'Languages',
      value: `${profile.primary_language} (Native) · English (${profile.english_proficiency})`,
    },
  ];

  return (
    <section id="about" className="theme-section-alt py-24 sm:py-32 relative border-b theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
        >
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.22em] theme-accent font-semibold">
              01 — Identity &amp; Academic Journey
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold theme-ink-1 mt-3">
              Technologist, Researcher &amp;{' '}
              <span className="editorial-serif italic font-normal text-[#6027ff]">Builder</span> from
              Somalia
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base theme-ink-2 leading-relaxed">
            Bridging software engineering, low-resource Somali speech AI, scientific research, and
            practical ICT education to build intelligent systems for Africa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 theme-card rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b theme-border">
                <div>
                  <h3 className="text-xl font-bold theme-ink-1">Professional Biography</h3>
                  <p className="text-xs font-mono theme-ink-3 mt-0.5">{profile.profession}</p>
                </div>

                <div className="inline-flex p-1 rounded-xl theme-chip">
                  <button
                    type="button"
                    onClick={() => setBioTab('short')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      bioTab === 'short' ? 'bg-[#6027ff] text-[#eef0f4]' : 'theme-ink-2'
                    }`}
                  >
                    Executive Summary
                  </button>
                  <button
                    type="button"
                    onClick={() => setBioTab('extended')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      bioTab === 'extended' ? 'bg-[#6027ff] text-[#eef0f4]' : 'theme-ink-2'
                    }`}
                  >
                    Full Narrative
                  </button>
                </div>
              </div>

              <p className="theme-ink-2 leading-[1.85] text-[15px] sm:text-base">
                {bioTab === 'short' ? profile.short_bio : profile.extended_bio}
              </p>
            </div>

            <blockquote className="pt-6 border-t theme-border space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] theme-accent font-semibold">
                Long-Term Vision
              </div>
              <p className="editorial-serif italic text-xl sm:text-2xl theme-ink-1 leading-relaxed">
                &ldquo;{profile.career_vision}&rdquo;
              </p>
            </blockquote>
          </motion.div>

          {/* Signature Midnight Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 midnight-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 pb-6 border-b border-[#eef0f4]/10">
                <div className="w-14 h-14 rounded-2xl bg-[#6027ff] border border-[#eef0f4]/25 flex items-center justify-center font-display font-extrabold text-xl text-[#eef0f4] overflow-hidden shrink-0">
                  {profile.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.full_name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    profile.monogram || 'AA'
                  )}
                </div>
                <div>
                  <div className="text-base font-bold text-[#eef0f4]">{profile.full_name}</div>
                  <div className="text-xs font-mono text-[#a78bfa] mt-0.5">
                    {profile.country} · Profile Dossier
                  </div>
                </div>
              </div>

              <dl className="divide-y divide-[#eef0f4]/10 mt-2">
                {dossier.map((item) => (
                  <div key={item.label} className="py-3.5 flex flex-col gap-1">
                    <dt className="text-[10px] font-mono uppercase tracking-wider text-[#eef0f4]/50">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#eef0f4]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="theme-card rounded-3xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 text-xs font-mono">
                  <span className="inline-flex items-center gap-2 theme-accent font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    {edu.status}
                  </span>
                  <span className="theme-ink-3">{edu.period}</span>
                </div>

                <div>
                  <h3 className="text-xl font-bold theme-ink-1">{edu.institution}</h3>
                  <p className="text-sm font-semibold theme-ink-2 mt-1">{edu.degree}</p>
                  {edu.faculty && <p className="text-xs theme-ink-3 mt-1">{edu.faculty}</p>}
                </div>
              </div>

              <div className="space-y-4 pt-5 border-t theme-border">
                {edu.coursework.length > 0 && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.18em] theme-ink-3 mb-2">
                      Selected Coursework
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((c) => (
                        <span key={c} className="text-xs font-medium px-2.5 py-1 rounded-lg theme-chip">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.learning_interests.length > 0 && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.18em] theme-ink-3 mb-1.5">
                      Academic &amp; Interdisciplinary Focus
                    </div>
                    <p className="text-xs theme-ink-2 leading-relaxed">
                      {edu.learning_interests.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
