import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Mail } from 'lucide-react';
import type { VentureInfo } from '@/types/portfolio';

interface VentureCommunitySectionProps {
  venture: VentureInfo;
}

export const VentureCommunitySection: React.FC<VentureCommunitySectionProps> = ({ venture }) => {
  return (
    <section id="venture" className="theme-section py-24 sm:py-32 relative border-b theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] theme-accent font-semibold">
            05 — Entrepreneurship &amp; Community Impact
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold theme-ink-1 mt-3">
            {venture.name} &amp; Empowering{' '}
            <span className="editorial-serif italic font-normal text-[#6027ff]">Somali</span>{' '}
            Builders
          </h2>
        </motion.div>

        {/* Flagship Midnight JSOM TECH Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="midnight-card rounded-[2rem] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 border-[#6027ff]/40"
        >
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#eef0f4]/60">
              <span className="text-[#a78bfa] uppercase">{venture.industry}</span>
              <span>/</span>
              <span>Founded {venture.founded}</span>
              <span>/</span>
              <span>{venture.headquarters}</span>
            </div>

            <div>
              <h3 className="text-4xl sm:text-5xl font-display font-extrabold text-[#eef0f4] tracking-tight">
                {venture.name}
              </h3>
              <p className="editorial-serif italic text-2xl sm:text-3xl text-[#a78bfa] mt-2">
                &ldquo;{venture.slogan}&rdquo;
              </p>
              <p className="text-xs font-mono text-[#eef0f4]/55 mt-1.5">Vision: {venture.vision}</p>
            </div>

            <p className="text-sm sm:text-base text-[#eef0f4]/80 leading-relaxed max-w-2xl">
              {venture.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={venture.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold btn-brand"
              >
                Visit {venture.website.replace(/^https?:\/\//, '')}
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${venture.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-medium bg-black/50 border border-[#eef0f4]/15 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#a78bfa]" />
                {venture.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[#eef0f4]/10 lg:pl-8">
            <div className="space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#eef0f4]/50">
                Core Services &amp; Products
              </div>
              <div className="space-y-2.5">
                {venture.services.map((service) => (
                  <div key={service} className="flex items-center gap-3 text-sm text-[#eef0f4]/90">
                    <span className="w-5 h-5 rounded-md bg-[#6027ff] text-[#eef0f4] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#eef0f4]/10 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#a78bfa]">
                {venture.earlier_journey_title}
              </div>
              <p className="text-xs sm:text-sm text-[#eef0f4]/65 leading-relaxed">
                {venture.earlier_journey_story}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Community Impact & Career Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="theme-card rounded-3xl p-7 sm:p-9 space-y-6"
          >
            <div className="pb-4 border-b theme-border">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] theme-accent font-semibold">
                Education &amp; Mentorship
              </div>
              <h3 className="text-2xl font-bold theme-ink-1 mt-1.5">
                Teaching &amp; Community Impact
              </h3>
            </div>

            <ul className="space-y-3.5">
              {venture.community_impact.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm theme-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6027ff] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="theme-card rounded-3xl p-7 sm:p-9 space-y-6"
          >
            <div className="pb-4 border-b theme-border">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] theme-accent font-semibold">
                Horizon &amp; Ambition
              </div>
              <h3 className="text-2xl font-bold theme-ink-1 mt-1.5">Career Vision &amp; Goals</h3>
            </div>

            <ul className="space-y-3.5">
              {venture.career_goals.map((goal) => (
                <li key={goal} className="flex items-start gap-3 text-sm theme-ink-2 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6027ff] shrink-0" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
