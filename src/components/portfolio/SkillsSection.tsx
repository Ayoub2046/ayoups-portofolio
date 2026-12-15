import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  Code2,
  Database,
  Layout,
  Palette,
  Search,
  Server,
  Terminal,
} from 'lucide-react';
import type { SkillGroup } from '@/types/portfolio';

interface SkillsSectionProps {
  skills: SkillGroup[];
}

function renderSkillIcon(name: string) {
  const cls = 'w-4 h-4 text-[#6027ff]';
  switch (name) {
    case 'terminal':
      return <Terminal className={cls} />;
    case 'layout':
      return <Layout className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'brain':
      return <Brain className={cls} />;
    case 'bar-chart':
      return <BarChart3 className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return skills;
    return skills
      .map((group) => {
        const catMatch = group.category.toLowerCase().includes(q);
        const matchingSkills = group.skills.filter((s) => s.toLowerCase().includes(q));
        if (catMatch) return group;
        if (matchingSkills.length > 0) return { ...group, skills: matchingSkills };
        return null;
      })
      .filter((g): g is SkillGroup => Boolean(g));
  }, [skills, query]);

  return (
    <section id="skills" className="theme-section-alt py-24 sm:py-32 relative border-b theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] theme-accent font-semibold">
              06 — Technical Stack Inventory
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold theme-ink-1 mt-3">
              Engineering, AI &amp;{' '}
              <span className="editorial-serif italic font-normal text-[#6027ff]">Design</span>{' '}
              Capabilities
            </h2>
            <p className="theme-ink-2 mt-3 text-sm sm:text-base">
              A grounded working inventory reflecting real project builds, research prototypes, and
              continuous engineering growth.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 theme-ink-3 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter stack (e.g. Supabase, TTS)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl theme-input text-sm"
            />
          </div>
        </div>

        <div className="theme-card rounded-3xl overflow-hidden divide-y theme-border">
          {filtered.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg theme-chip flex items-center justify-center">
                    {renderSkillIcon(group.icon)}
                  </span>
                  <h3 className="text-base font-bold theme-ink-1">{group.category}</h3>
                </div>
                {group.focus_note && <p className="text-xs theme-ink-3 pl-10">{group.focus_note}</p>}
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2 items-center">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3.5 py-2 rounded-xl theme-chip hover:border-[#6027ff] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
