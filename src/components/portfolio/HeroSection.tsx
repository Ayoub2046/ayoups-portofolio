import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  FileDown,
  Github,
  Globe,
  Mail,
  MapPin,
  Mic,
  Sparkles,
} from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { Hero3DScene } from '@/components/three/Hero3DScene';

interface HeroSectionProps {
  profile: ProfileData;
  projectCount: number;
  publicationCount: number;
}

const ANIMATED_ROLES = [
  'Software Developer',
  'AI & ML Researcher',
  'Somali NLP & Speech AI Builder',
  'Founder of JSOM TECH',
  'ICT Educator & Innovator',
];

const MARQUEE_ITEMS = [
  'DEEP LEARNING INDABA 2026 · LAGOS, NIGERIA',
  'INDABAX SOMALIA 2025 WINNER',
  'CAAWIYEAI · SOMALI TEXT-TO-SPEECH (MAAY & MAXAATIRI)',
  'PUBLISHED IN JETIR · JULY 2025',
  'FOUNDER & TECH LEAD · JSOM TECH',
  'ZAMZAM UNIVERSITY OF SCIENCE & TECHNOLOGY',
  'BAIDOA BEDROCK ICT INSTRUCTOR',
];

function useTypewriterRoles(roles: string[]) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [display, setDisplay] = useState(roles[0]);
  const [phase, setPhase] = useState<'pausing' | 'deleting' | 'typing'>('pausing');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const currentRole = roles[roleIdx];
    let timer: number;

    if (phase === 'pausing') {
      timer = window.setTimeout(() => setPhase('deleting'), 2100);
    } else if (phase === 'deleting') {
      if (display.length > 0) {
        timer = window.setTimeout(() => {
          setDisplay(currentRole.slice(0, display.length - 1));
        }, 32);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setPhase('typing');
      }
    } else {
      if (display.length < currentRole.length) {
        timer = window.setTimeout(() => {
          setDisplay(currentRole.slice(0, display.length + 1));
        }, 58);
      } else {
        setPhase('pausing');
      }
    }

    return () => window.clearTimeout(timer);
  }, [display, phase, roleIdx, roles]);

  return display;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  projectCount,
  publicationCount,
}) => {
  const typedRole = useTypewriterRoles(ANIMATED_ROLES);
  const nameWords = profile.full_name.split(' ');

  return (
    <section id="top" className="relative pt-28 sm:pt-36 pb-0 overflow-hidden codespot-hero-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Personal Portfolio Hero with Kinetic Text Animations */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full theme-chip text-xs font-medium"
          >
            <span className="h-2 w-2 rounded-full bg-[#6027ff] animate-pulse" />
            <span className="theme-ink-1">{profile.availability_badge}</span>
          </motion.div>

          {/* Animated Personal Portfolio Headline */}
          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] theme-accent font-semibold"
            >
              Personal Portfolio · {profile.current_location}
            </motion.p>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.65rem] font-extrabold leading-[1.05] tracking-[-0.04em] theme-ink-1">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="inline-block mr-3 sm:mr-4 font-semibold theme-ink-2"
              >
                Hi, I&apos;m
              </motion.span>
              {nameWords.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.55,
                    delay: 0.22 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-3 sm:mr-4 last:mr-0 cs-gradient-text"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Animated Typewriter Role Subheadline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="min-h-[2.4rem] sm:min-h-[3rem] flex items-center justify-center"
            >
              <p className="text-xl sm:text-3xl font-display font-bold theme-ink-1 tracking-tight">
                <span>{typedRole}</span>
                <span className="typing-cursor" aria-hidden="true" />
              </p>
            </motion.div>
          </div>

          {/* Concise Personal Portfolio Bio */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55 }}
            className="text-base sm:text-lg theme-ink-2 max-w-2xl mx-auto leading-relaxed"
          >
            IT Student at <strong className="theme-ink-1 font-semibold">{profile.university}</strong>{' '}
            and Founder of <strong className="theme-ink-1 font-semibold">JSOM TECH</strong>.{' '}
            {profile.tagline}
          </motion.p>

          {/* Centered CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65 }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold btn-brand"
            >
              View My Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={profile.cv_url || '/api/cv/download?format=doc'}
              download
              target={profile.cv_url ? '_blank' : undefined}
              rel={profile.cv_url ? 'noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold btn-secondary-cs"
            >
              <FileDown className="w-4 h-4 text-[#6027ff]" />
              Download CV
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium theme-chip hover:border-[#6027ff] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#6027ff]" />
              3D Research Lab
            </a>
          </motion.div>

          {/* Verified Links Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs font-mono theme-ink-3"
          >
            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            )}
            {profile.huggingface_url && (
              <a
                href={profile.huggingface_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
              >
                <Mic className="w-3.5 h-3.5" /> Hugging Face
              </a>
            )}
            {profile.company_url && (
              <a
                href={profile.company_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" /> jsomtech.com
              </a>
            )}
            <a
              href={`mailto:${profile.personal_email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#6027ff] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> {profile.personal_email}
            </a>
          </motion.div>
        </div>

        {/* Clean 2-Panel Visual Showcase: 3D Orbit Sphere + Founder Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16 cs-window rounded-3xl overflow-hidden max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#eef0f4]/10 items-stretch">
            {/* Left Panel: Interactive 3D WebGL Neural Orbit Sphere */}
            <div className="lg:col-span-7 relative bg-[radial-gradient(circle_at_50%_50%,rgba(96,39,255,0.24),transparent_70%)] min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
              <Hero3DScene forceDark className="h-[380px] sm:h-[440px]" />
            </div>

            {/* Right Panel: Founder Portrait Showcase */}
            <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-[#0d0720]/85">
              <div className="relative aspect-[4/5] w-full max-w-[300px] mx-auto lg:max-w-none rounded-2xl overflow-hidden bg-[#000000] border border-[#eef0f4]/14">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.full_name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#130c2d] via-[#090517] to-[#000000]">
                    <div className="w-24 h-24 rounded-full bg-[#6027ff] flex items-center justify-center font-display font-extrabold text-3xl text-[#eef0f4] shadow-[0_0_50px_rgba(96,39,255,0.75)] border-4 border-[#eef0f4]/20 mb-4">
                      {profile.monogram || 'AA'}
                    </div>
                    <div className="text-base font-display font-bold text-[#eef0f4]">
                      {profile.full_name}
                    </div>
                    <div className="text-xs font-mono text-[#a78bfa] mt-1">
                      {profile.current_location}
                    </div>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#000000] via-[#000000]/80 to-transparent">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#a78bfa]">
                    Developer · AI Researcher
                  </div>
                  <div className="text-lg font-display font-bold text-[#eef0f4]">
                    {profile.full_name}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-[11px] font-mono">
                <div className="px-3 py-2.5 rounded-xl bg-[#000000]/60 border border-[#eef0f4]/10 text-[#eef0f4]/85">
                  <div className="inline-flex items-center gap-1.5 text-[#a78bfa] font-semibold">
                    <Award className="w-3.5 h-3.5 text-[#6027ff]" /> IndabaX
                  </div>
                  <div className="mt-0.5 text-[#eef0f4]">2025 Winner</div>
                </div>
                <div className="px-3 py-2.5 rounded-xl bg-[#000000]/60 border border-[#eef0f4]/10 text-[#eef0f4]/85">
                  <div className="inline-flex items-center gap-1.5 text-[#a78bfa] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#6027ff]" /> DLI 2026
                  </div>
                  <div className="mt-0.5 text-[#eef0f4]">Lagos, Nigeria</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Personal Portfolio Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pb-16">
          {[
            { value: `${projectCount}+`, label: 'AI, NLP & SaaS Projects' },
            { value: `${publicationCount}`, label: 'JETIR Published Paper (Jul 2025)' },
            { value: 'IndabaX 2025', label: 'Somalia Winner · DLI 2026 Lagos' },
            { value: 'JSOM TECH', label: 'Founder · Baidoa, Somalia' },
          ].map((stat) => (
            <div key={stat.label} className="cs-card rounded-2xl p-5 text-center sm:text-left">
              <div className="text-2xl sm:text-3xl font-display font-extrabold theme-ink-1">
                {stat.value}
              </div>
              <div className="text-xs font-mono theme-ink-3 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recognition Marquee */}
      <div className="border-y border-[#eef0f4]/10 bg-[#130c2d] py-3.5 overflow-hidden">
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
