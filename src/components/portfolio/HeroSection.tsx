import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Camera,
  Code2,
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

type CodeTabKey = 'profile' | 'caawiye' | 'climate';

const CODE_TABS: Record<CodeTabKey, { filename: string; lines: Array<{ n: number; code: string }> }> = {
  profile: {
    filename: 'ayuob.profile.ts',
    lines: [
      { n: 1, code: 'export const developer = {' },
      { n: 2, code: '  name: "Ayuob Adan Abdi",' },
      { n: 3, code: '  base: "Baidoa, Somalia",' },
      { n: 4, code: '  university: "ZUST · Computer Science",' },
      { n: 5, code: '  venture: "JSOM TECH (Founder)",' },
      { n: 6, code: '  focus: ["Somali NLP & TTS", "Climate AI", "SaaS"],' },
      { n: 7, code: '  awards: ["IndabaX Somalia 2025 Winner"],' },
      { n: 8, code: '  conference: "Deep Learning Indaba 2026 · Lagos",' },
      { n: 9, code: '  publication: "JETIR · Digital Inclusion (2025)",' },
      { n: 10, code: '};' },
    ],
  },
  caawiye: {
    filename: 'caawiye_tts.py',
    lines: [
      { n: 1, code: 'from transformers import pipeline' },
      { n: 2, code: '' },
      { n: 3, code: '# CaawiyeAI — Somali Neural Text-to-Speech' },
      { n: 4, code: 'MODEL_ID = "Ayoubadanabdi/SOMALITTS"' },
      { n: 5, code: 'DATASET  = "SomaliDatasets/somali-tts"' },
      { n: 6, code: 'VARIETIES = ["Maxaatiri", "Maay"]' },
      { n: 7, code: '' },
      { n: 8, code: 'tts = pipeline("text-to-speech", model=MODEL_ID)' },
      { n: 9, code: 'speech = tts("Howshaada ku aamin jiil dhisan!")' },
      { n: 10, code: 'speech.save("caawiye_output.wav")' },
    ],
  },
  climate: {
    filename: 'climate_risk.py',
    lines: [
      { n: 1, code: 'import xgboost as xgb' },
      { n: 2, code: 'from open_meteo import fetch_somalia_telemetry' },
      { n: 3, code: '' },
      { n: 4, code: '# AI-Driven Climate Risk Early Warning' },
      { n: 5, code: 'features = fetch_somalia_telemetry(city="Baidoa")' },
      { n: 6, code: 'models = ["RandomForest", "GradientBoosting", "XGBoost"]' },
      { n: 7, code: '' },
      { n: 8, code: 'risk = xgb.predict_extremes(' },
      { n: 9, code: '    features, targets=["heat", "drought", "rainfall"]' },
      { n: 10, code: ')' },
    ],
  },
};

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
  const [activeTab, setActiveTab] = useState<CodeTabKey>('profile');

  return (
    <section id="top" className="relative pt-28 sm:pt-36 pb-0 overflow-hidden codespot-hero-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered CodeSpot High-Impact Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center space-y-6"
        >
          {/* Top Glowing Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full theme-chip text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-[#6027ff] animate-pulse" />
            <span className="theme-ink-1">{profile.availability_badge}</span>
          </div>

          {/* Commanding Centered CodeSpot Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[4.4rem] font-extrabold leading-[1.06] tracking-[-0.035em] theme-ink-1">
            Building Intelligent{' '}
            <span className="cs-gradient-text">AI &amp; Software</span>
            <br className="hidden sm:block" /> Solutions from Somalia
          </h1>

          {/* Concise Executive Value Proposition */}
          <p className="text-base sm:text-lg theme-ink-2 max-w-2xl mx-auto leading-relaxed">
            I&apos;m <strong className="theme-ink-1 font-semibold">{profile.full_name}</strong> —{' '}
            {profile.headline}. {profile.tagline}
          </p>

          {/* Centered Dual CodeSpot CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold btn-brand"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold btn-secondary-cs"
            >
              <Sparkles className="w-4 h-4 text-[#6027ff]" />
              Open 3D Research Lab
            </a>
          </div>

          {/* Verified Links Row */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs font-mono theme-ink-3">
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
          </div>
        </motion.div>

        {/* ====================================================================
         * SIGNATURE CODESPOT DEVELOPER IDE + 3D OBSERVATORY + PORTRAIT STAGE
         * ==================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16 cs-window rounded-3xl overflow-hidden"
        >
          {/* Window Chrome Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#eef0f4]/10 bg-[#070312]">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#eef0f4]/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#eef0f4]/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#6027ff]" />
              </div>

              {/* Switchable Code Tabs */}
              <div className="flex items-center gap-1 overflow-x-auto">
                {(Object.keys(CODE_TABS) as CodeTabKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === key
                        ? 'bg-[#6027ff] text-[#eef0f4] font-semibold'
                        : 'text-[#eef0f4]/55 hover:text-[#eef0f4] hover:bg-white/5'
                    }`}
                  >
                    <Code2 className="w-3 h-3" />
                    {CODE_TABS[key].filename}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-[#eef0f4]/60">
              <MapPin className="w-3.5 h-3.5 text-[#a78bfa]" />
              <span>{profile.current_location}</span>
              <span className="text-[#eef0f4]/25">·</span>
              <span className="text-[#a78bfa]">3D WebGL Active</span>
            </div>
          </div>

          {/* 3-Panel Interactive Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#eef0f4]/10">
            {/* Panel 1: Live Developer Code Editor */}
            <div className="lg:col-span-5 p-5 sm:p-6 bg-[#070312]/90 flex flex-col justify-between gap-4">
              <div className="font-mono text-xs sm:text-[12.5px] leading-6 overflow-x-auto">
                {CODE_TABS[activeTab].lines.map((row) => (
                  <div key={row.n} className="flex gap-4">
                    <span className="w-5 text-right select-none text-[#eef0f4]/25 shrink-0">
                      {row.n}
                    </span>
                    <span
                      className={
                        row.code.trim().startsWith('#')
                          ? 'text-[#a78bfa]/75 italic'
                          : row.code.includes('"')
                            ? 'text-[#eef0f4]/90'
                            : 'text-[#c4b5fd]'
                      }
                    >
                      {row.code || '\u00A0'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#eef0f4]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#eef0f4]/55">
                <span className="inline-flex items-center gap-1.5 text-[#a78bfa]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6027ff]" />
                  Ready · Astro + React + Supabase
                </span>
                <span>UTF-8</span>
              </div>
            </div>

            {/* Panel 2: Interactive 3D WebGL Neural Constellation */}
            <div className="lg:col-span-4 relative bg-[radial-gradient(circle_at_50%_50%,rgba(96,39,255,0.22),transparent_70%)] min-h-[340px] flex items-center justify-center">
              <Hero3DScene forceDark className="h-[340px] lg:h-[380px]" />
            </div>

            {/* Panel 3: Founder Portrait Card */}
            <div className="lg:col-span-3 p-5 flex flex-col justify-between gap-4 bg-[#0d0720]/80">
              <div className="relative aspect-[4/5] w-full max-w-[240px] mx-auto lg:max-w-none rounded-2xl overflow-hidden bg-[#000000] border border-[#eef0f4]/12">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.full_name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-b from-[#130c2d] to-[#000000]">
                    <div className="w-20 h-20 rounded-full bg-[#6027ff] flex items-center justify-center font-display font-extrabold text-2xl text-[#eef0f4] shadow-[0_0_40px_rgba(96,39,255,0.65)] mb-4">
                      {profile.monogram || 'AA'}
                    </div>
                    <div className="text-xs font-semibold text-[#eef0f4]">{profile.full_name}</div>
                    <a
                      href="/admin"
                      className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#6027ff] text-[#eef0f4] hover:bg-[#713eff] transition-colors"
                    >
                      <Camera className="w-3 h-3" /> Add Photo
                    </a>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#000000] via-[#000000]/80 to-transparent">
                  <div className="text-[10px] font-mono text-[#a78bfa]">FOUNDER &amp; RESEARCHER</div>
                  <div className="text-sm font-display font-bold text-[#eef0f4]">
                    {profile.full_name}
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-[11px] font-mono">
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#000000]/60 border border-[#eef0f4]/10 text-[#eef0f4]/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#6027ff]" /> IndabaX
                  </span>
                  <span className="text-[#a78bfa] font-semibold">2025 Winner</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#000000]/60 border border-[#eef0f4]/10 text-[#eef0f4]/80">
                  <span>DLI 2026</span>
                  <span className="text-[#eef0f4]">Lagos, NG</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CodeSpot 4-Column Metrics Bar */}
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
