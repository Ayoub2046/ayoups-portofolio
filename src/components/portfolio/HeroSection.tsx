import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  Github,
  Globe,
  Mail,
  MapPin,
  Mic,
  Sparkles,
} from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { Hero3DScene } from '@/components/three/Hero3DScene';
import { TiltCard3D } from '@/components/ui/TiltCard3D';

interface HeroSectionProps {
  profile: ProfileData;
  projectCount: number;
  publicationCount: number;
}

const MARQUEE_ITEMS = [
  'DEEP LEARNING INDABA 2026 · LAGOS, NIGERIA',
  'INDABAX SOMALIA 2025 WINNER',
  'CAAWIYEAI · SOMALI TEXT-TO-SPEECH (MAAY & MAXAATIRI)',
  'PUBLISHED IN JETIR · JULY 2025',
  'FOUNDER & TECH LEAD · JSOM TECH',
  'ZAMZAM UNIVERSITY OF SCIENCE & TECHNOLOGY',
  'BAIDOA BEDROCK ICT INSTRUCTOR',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  projectCount,
  publicationCount,
}) => {
  return (
    <section id="top" className="relative overflow-hidden hero-canvas-bg theme-ink-1">
      {/* Full-Bleed Ambient 3D WebGL Neural Space Backdrop */}
      <div className="absolute inset-0 opacity-75 pointer-events-auto">
        <Hero3DScene className="w-full h-full min-h-[720px]" />
      </div>

      {/* Theme-aware editorial readability vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--hero-vignette)' }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{ background: 'var(--hero-bottom-fade)' }}
      />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Identity & Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full theme-chip text-xs font-medium backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6027ff] opacity-90" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6027ff]" />
              </span>
              <span className="theme-ink-1">{profile.availability_badge}</span>
            </div>

            {/* Sculptural Syne + Instrument Serif Lockup */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] theme-accent font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6027ff]" />
                  {profile.current_location}
                </span>
                <span className="opacity-35">·</span>
                <span>{profile.university}</span>
              </div>

              <h1 className="text-5xl sm:text-6xl xl:text-[4.85rem] font-extrabold leading-[0.98] tracking-[-0.04em] theme-ink-1">
                {profile.full_name}
              </h1>

              <p className="editorial-serif italic text-2xl sm:text-3xl theme-accent leading-snug max-w-2xl">
                {profile.headline}
              </p>

              <p className="text-sm sm:text-base theme-ink-2 leading-relaxed max-w-xl font-normal">
                {profile.tagline}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold btn-brand"
              >
                Explore Selected Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#research"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold btn-contrast"
              >
                3D Research Lab
                <ArrowUpRight className="w-4 h-4 text-[#6027ff]" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium theme-chip hover:border-[#6027ff] transition-colors"
              >
                Contact
              </a>
            </div>

            {/* Verified Presence Bar */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-4 border-t theme-border text-xs font-mono theme-ink-2">
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#6027ff]" /> GitHub
                </a>
              )}
              {profile.huggingface_url && (
                <a
                  href={profile.huggingface_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
                >
                  <Mic className="w-3.5 h-3.5 text-[#6027ff]" /> Hugging Face
                </a>
              )}
              {profile.company_url && (
                <a
                  href={profile.company_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-[#6027ff]" /> jsomtech.com
                </a>
              )}
              <a
                href={`mailto:${profile.personal_email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#6027ff]" /> {profile.personal_email}
              </a>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-3 gap-3.5 pt-2 max-w-lg">
              <div className="theme-card rounded-2xl px-4 py-3.5">
                <div className="text-2xl font-display font-extrabold theme-ink-1">
                  {projectCount}+
                </div>
                <div className="text-[11px] font-mono theme-ink-3 mt-0.5">AI &amp; SaaS Builds</div>
              </div>
              <div className="theme-card rounded-2xl px-4 py-3.5">
                <div className="text-2xl font-display font-extrabold theme-ink-1">
                  {publicationCount}
                </div>
                <div className="text-[11px] font-mono theme-ink-3 mt-0.5">JETIR Paper</div>
              </div>
              <div className="theme-card rounded-2xl px-4 py-3.5 border-[#6027ff]/40">
                <div className="text-2xl font-display font-extrabold text-[#6027ff]">2025</div>
                <div className="text-[11px] font-mono theme-ink-3 mt-0.5">IndabaX Winner</div>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Interactive Founder Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[390px]">
              <TiltCard3D intensity={7} className="portrait-frame rounded-[2rem] p-3.5 relative">
                <div className="relative aspect-[4/5] w-full rounded-[1.5rem] overflow-hidden bg-[#0a0518] border border-[#eef0f4]/10">
                  {profile.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.full_name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full relative flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#130c2d] via-[#0b061d] to-[#000000]">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(96,39,255,0.42),transparent_65%)]" />
                      <div className="relative w-32 h-32 rounded-full bg-[#6027ff] flex items-center justify-center font-display font-extrabold text-4xl text-[#eef0f4] shadow-[0_0_60px_rgba(96,39,255,0.75)] border-4 border-[#eef0f4]/20 mb-6">
                        {profile.monogram || 'AA'}
                      </div>
                      <div className="relative space-y-2">
                        <div className="text-lg font-display font-bold text-[#eef0f4]">
                          {profile.full_name}
                        </div>
                        <p className="text-xs text-[#eef0f4]/65 max-w-[220px] mx-auto leading-relaxed">
                          Add your personal portrait from the Admin Dashboard to showcase it here.
                        </p>
                        <a
                          href="/admin"
                          className="inline-flex items-center gap-1.5 mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#6027ff] text-[#eef0f4] hover:bg-[#723dff] transition-colors"
                        >
                          <Camera className="w-3.5 h-3.5" /> Upload Photo in Admin
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#000000] via-[#000000]/80 to-transparent">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#a78bfa]">
                          FOUNDER · AI RESEARCHER
                        </div>
                        <div className="text-lg font-display font-bold text-[#eef0f4] leading-tight">
                          {profile.full_name}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#6027ff] text-[#eef0f4] text-[10px] font-mono font-semibold">
                        <Sparkles className="w-3 h-3" /> SOMALIA
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 px-2 py-1.5 flex items-center justify-between text-[11px] font-mono text-[#eef0f4]/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#6027ff]" />
                    DLI 2026 · Lagos
                  </span>
                  <span className="text-[#eef0f4]/30">|</span>
                  <span>JSOM TECH</span>
                  <span className="text-[#eef0f4]/30">|</span>
                  <span>CaawiyeAI</span>
                </div>
              </TiltCard3D>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Recognition Marquee */}
      <div className="relative z-10 border-y border-[#eef0f4]/10 bg-[#130c2d] py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 px-6 text-[11px] font-mono uppercase tracking-[0.2em] text-[#eef0f4]/85 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#6027ff]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
