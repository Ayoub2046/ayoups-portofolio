import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Building2,
  CloudSun,
  GraduationCap,
  Layers,
} from 'lucide-react';

const CAPABILITIES = [
  {
    icon: Brain,
    tag: 'NLP & Speech AI',
    title: 'Somali Language & Speech AI',
    description:
      'Fine-tuning and deploying low-resource neural Text-to-Speech systems (CaawiyeAI) supporting Maay and Maxaatiri varieties with open Hugging Face datasets.',
    href: '#projects',
  },
  {
    icon: Layers,
    tag: 'Full-Stack SaaS',
    title: 'Scalable Web & SaaS Systems',
    description:
      'Engineering end-to-end platforms like E-MADAARIS school management SaaS and Keydso Maanta using Astro, React, Node.js, PostgreSQL, Supabase, Bootstrap & Tailwind.',
    href: '#projects',
  },
  {
    icon: CloudSun,
    tag: 'Applied ML',
    title: 'AI for Climate Risk Prediction',
    description:
      'Building machine learning prototypes combining Open-Meteo telemetry with Random Forest, Gradient Boosting, XGBoost, and LSTM models to forecast extreme weather.',
    href: '#research',
  },
  {
    icon: BookOpen,
    tag: 'Scientific Research',
    title: 'ICT & Computational Research',
    description:
      'Published in JETIR (July 2025) on internet connectivity and digital inclusion in Baidoa, while advancing research interests in computational neuroscience.',
    href: '#research',
  },
  {
    icon: Building2,
    tag: 'Entrepreneurship',
    title: 'JSOM TECH Digital Solutions',
    description:
      'Founder & Technology Lead building digital products, UI/UX brand systems, school platforms, and AI-powered solutions—"Howshaada Ku Aamin Jiil Dhisan!"',
    href: '#venture',
  },
  {
    icon: GraduationCap,
    tag: 'Education & Impact',
    title: 'ICT Teaching & Mentorship',
    description:
      'Teaching practical ICT skills at Baidoa Bedrock ICT Campus, representing IT students at ZUST, and championing youth AI workshops across Somalia.',
    href: '#experience',
  },
];

export const CapabilitiesSection: React.FC = () => {
  return (
    <section id="capabilities" className="theme-section-alt py-24 sm:py-28 border-b theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Centered CodeSpot Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-3"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full theme-chip text-[11px] font-mono uppercase tracking-widest theme-accent font-semibold">
            Core Disciplines
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold theme-ink-1">
            Where Software Engineering Meets{' '}
            <span className="cs-gradient-text">AI Research</span>
          </h2>
          <p className="text-sm sm:text-base theme-ink-2 leading-relaxed">
            Six interconnected domains spanning neural speech synthesis, full-stack SaaS architecture,
            academic publication, entrepreneurship, and ICT education in Somalia.
          </p>
        </motion.div>

        {/* CodeSpot 3x2 Clean Icon Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, idx) => (
            <motion.a
              key={cap.title}
              href={cap.href}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              className="group cs-card rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-xl bg-[#6027ff]/15 border border-[#6027ff]/35 text-[#6027ff] flex items-center justify-center group-hover:bg-[#6027ff] group-hover:text-[#eef0f4] transition-colors">
                    <cap.icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-mono theme-ink-3 uppercase tracking-wider">
                    {cap.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold theme-ink-1 group-hover:text-[#6027ff] transition-colors">
                  {cap.title}
                </h3>

                <p className="text-sm theme-ink-2 leading-relaxed">{cap.description}</p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-semibold theme-accent">
                Explore section
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
