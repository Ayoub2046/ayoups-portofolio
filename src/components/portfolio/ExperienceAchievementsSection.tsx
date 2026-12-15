import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Trophy } from 'lucide-react';
import type { AchievementItem, ExperienceItem } from '@/types/portfolio';

interface ExperienceAchievementsSectionProps {
  experiences: ExperienceItem[];
  achievements: AchievementItem[];
}

export const ExperienceAchievementsSection: React.FC<ExperienceAchievementsSectionProps> = ({
  experiences,
  achievements,
}) => {
  return (
    <section id="experience" className="theme-section-alt py-24 sm:py-32 relative border-b theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full theme-chip text-[11px] font-mono uppercase tracking-widest theme-accent font-semibold">
              Experience &amp; Leadership
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold theme-ink-1">
              Leadership, Teaching &amp; <span className="cs-gradient-text">Ventures</span>
            </h2>
            <p className="text-sm sm:text-base theme-ink-2 leading-relaxed">
              Founding technology ventures, instructing ICT learners in Baidoa, representing IT
              students at ZUST, and shipping full-stack software.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="cs-card rounded-2xl p-7 sm:p-8 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono theme-ink-3 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#6027ff]/15 text-[#6027ff] font-semibold uppercase">
                        {exp.type}
                      </span>
                      <span>{exp.period}</span>
                      <span>·</span>
                      <span>{exp.location}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold theme-ink-1">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <span className="text-sm font-semibold theme-ink-2">{exp.organization}</span>
                      {exp.website_url && (
                        <a
                          href={exp.website_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono theme-accent hover:underline"
                        >
                          {exp.website_url.replace(/^https?:\/\//, '')}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {exp.slogan && (
                    <span className="text-xs font-semibold text-[#eef0f4] bg-[#6027ff] rounded-xl px-3.5 py-1.5 self-start shrink-0">
                      &ldquo;{exp.slogan}&rdquo;
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-[15px] theme-ink-2 leading-relaxed">
                  {exp.description}
                </p>

                {exp.highlights.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t theme-border">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm theme-ink-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6027ff] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements, Conferences & African AI Community */}
        <div className="space-y-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] theme-accent font-semibold">
              African AI Community &amp; Recognition
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-bold theme-ink-1 mt-2 flex items-center gap-3">
              <Trophy className="w-7 h-7 text-[#6027ff]" />
              Conferences, Awards &amp; Programs
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="midnight-card rounded-3xl p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#6027ff] text-[#eef0f4] font-semibold">
                      {ach.badge}
                    </span>
                    <span className="text-[#eef0f4]/55">{ach.date_label}</span>
                  </div>

                  <h4 className="text-xl font-bold text-[#eef0f4]">{ach.title}</h4>

                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a78bfa]">
                    <MapPin className="w-3.5 h-3.5" />
                    {ach.location}
                  </div>

                  <p className="text-sm text-[#eef0f4]/75 leading-relaxed">{ach.description}</p>
                </div>

                {ach.note && (
                  <div className="pt-4 border-t border-[#eef0f4]/10 text-[11px] font-mono text-[#eef0f4]/55">
                    Note: {ach.note}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
