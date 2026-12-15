import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Database, ExternalLink, Github, Mic, X } from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '@/types/portfolio';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { ProjectVisualBanner } from './ProjectVisualBanner';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const STATUS_DOT: Record<ProjectStatus, { dot: string; label: string }> = {
  Deployed: { dot: 'bg-[#6027ff]', label: 'theme-accent' },
  Prototype: { dot: 'bg-[#a78bfa]', label: 'theme-accent' },
  'Published Research': { dot: 'bg-[#6027ff]', label: 'theme-ink-1' },
  'In Development': { dot: 'bg-[#7c4dff]', label: 'theme-ink-2' },
  Concept: { dot: 'bg-current opacity-40', label: 'theme-ink-3' },
};

type FilterKey = 'featured' | 'all' | 'ai' | 'software' | 'deployed';

const WAVE_HEIGHTS = [30, 58, 86, 44, 96, 68, 38, 88, 100, 62, 42, 78, 92, 54, 34, 72, 60, 40];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [filter, setFilter] = useState<FilterKey>('featured');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    switch (filter) {
      case 'featured':
        return projects.filter((p) => p.featured);
      case 'ai':
        return projects.filter((p) =>
          /ai|nlp|speech|climate|research|machine learning/i.test(
            `${p.category} ${p.technologies.join(' ')}`
          )
        );
      case 'software':
        return projects.filter((p) =>
          /saas|edtech|fintech|health|crm|web|software/i.test(p.category)
        );
      case 'deployed':
        return projects.filter((p) => p.status === 'Deployed' || p.status === 'Published Research');
      default:
        return projects;
    }
  }, [projects, filter]);

  const flagship = filter === 'featured' || filter === 'all' ? filtered[0] : null;
  const gridItems = flagship ? filtered.slice(1) : filtered;

  const filters: Array<{ key: FilterKey; label: string }> = [
    { key: 'featured', label: `Featured (${projects.filter((p) => p.featured).length})` },
    { key: 'all', label: `All (${projects.length})` },
    { key: 'ai', label: 'AI & Research' },
    { key: 'software', label: 'SaaS & Web' },
    { key: 'deployed', label: 'Live & Published' },
  ];

  return (
    <section id="projects" className="theme-section py-24 sm:py-32 relative border-b theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full theme-chip text-[11px] font-mono uppercase tracking-widest theme-accent font-semibold">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold theme-ink-1 mt-3">
              AI Models, Research &amp; <span className="cs-gradient-text">Software</span>
            </h2>
            <p className="theme-ink-2 mt-3 text-sm sm:text-base leading-relaxed">
              Every project carries an explicit lifecycle indicator—distinguishing deployed models
              and live products from prototypes, active SaaS builds, and concepts.
            </p>
          </div>

          <div className="inline-flex flex-wrap p-1 rounded-xl theme-chip gap-1 self-start lg:self-auto">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filter === f.key ? 'bg-[#6027ff] text-[#eef0f4]' : 'theme-ink-2 hover:text-[#6027ff]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship 2-Column Hero Project Spotlight */}
        {flagship && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="midnight-card rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-[#6027ff]/35"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-[#eef0f4]/50">FLAGSHIP #{flagship.number_label}</span>
                <span className="text-[#eef0f4]/25">/</span>
                <span className="inline-flex items-center gap-1.5 text-[#eef0f4]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6027ff]" />
                  {flagship.status}
                </span>
                <span className="text-[#eef0f4]/25">/</span>
                <span className="text-[#a78bfa]">{flagship.category}</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-4xl font-display font-bold text-[#eef0f4] tracking-tight">
                  {flagship.title}
                </h3>
                {flagship.subtitle && (
                  <p className="text-sm sm:text-base font-medium text-[#a78bfa] mt-1.5">
                    {flagship.subtitle}
                  </p>
                )}
              </div>

              <p className="text-[#eef0f4]/78 leading-relaxed text-sm sm:text-base">
                {flagship.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {flagship.technologies.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-black/55 border border-[#eef0f4]/12 text-[#eef0f4]/85"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {flagship.huggingface_url && (
                  <a
                    href={flagship.huggingface_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold btn-brand"
                  >
                    <Mic className="w-3.5 h-3.5" /> Open Hugging Face Model
                  </a>
                )}
                {flagship.dataset_url && (
                  <a
                    href={flagship.dataset_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-black/50 border border-[#eef0f4]/15 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                  >
                    <Database className="w-3.5 h-3.5 text-[#a78bfa]" /> Somali TTS Dataset
                  </a>
                )}
                {flagship.live_url && (
                  <a
                    href={flagship.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium bg-black/50 border border-[#eef0f4]/15 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                  >
                    SomaliDatasets Org <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(flagship)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#a78bfa] hover:text-[#eef0f4] px-2 py-2 cursor-pointer"
                >
                  Read Case Details <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#000000]/80 border border-[#6027ff]/30 p-6 space-y-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#eef0f4]/55">
                  <span className="text-[#a78bfa]">SOMALI SPEECH SYNTHESIS</span>
                  <span>MAAY · MAXAATIRI</span>
                </div>

                <div className="h-32 flex items-center justify-center gap-1.5 px-2">
                  {WAVE_HEIGHTS.map((h, i) => (
                    <div
                      key={i}
                      className="voice-bar w-2 rounded-full bg-gradient-to-t from-[#130c2d] via-[#6027ff] to-[#eef0f4]"
                      style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }}
                    />
                  ))}
                </div>

                <div className="pt-4 border-t border-[#eef0f4]/10 space-y-2">
                  {flagship.highlights.slice(0, 3).map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-xs text-[#eef0f4]/80">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#6027ff] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Adaptive 3D Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridItems.map((project, idx) => {
            const st = STATUS_DOT[project.status] || STATUS_DOT['In Development'];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              >
                <TiltCard3D className="group cs-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <ProjectVisualBanner project={project} />

                    <div className="flex items-center justify-between gap-3 text-xs font-mono">
                      <span className="theme-ink-3">#{project.number_label}</span>
                      <span className={`inline-flex items-center gap-1.5 font-medium ${st.label}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <div className="text-[11px] font-mono theme-accent mb-1">
                        {project.category}
                      </div>
                      <h3 className="text-xl font-bold theme-ink-1 leading-snug">{project.title}</h3>
                      {project.subtitle && (
                        <p className="text-xs theme-ink-3 mt-1">{project.subtitle}</p>
                      )}
                    </div>

                    <p className="text-sm theme-ink-2 leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="space-y-4 pt-5 border-t theme-border">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded theme-chip"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-medium theme-ink-2">
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#6027ff] transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" /> Code
                          </a>
                        )}
                        {project.huggingface_url && (
                          <a
                            href={project.huggingface_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#6027ff] transition-colors"
                          >
                            <Mic className="w-3.5 h-3.5" /> Model
                          </a>
                        )}
                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#6027ff] transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Live
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold theme-ink-1 hover:text-[#6027ff] transition-colors cursor-pointer"
                      >
                        Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Case Detail Modal — Crisp High-Contrast Light & Dark Theme Support */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#130c2d] text-[#eef0f4] border border-[#6027ff]/50 shadow-[0_32px_90px_-20px_rgba(96,39,255,0.55)]"
            >
              {/* Top Gradient Accent Strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#6027ff] via-[#a78bfa] to-[#6027ff]" />

              <div className="p-6 sm:p-8 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-[#eef0f4]/80">
                        PROJECT #{selected.number_label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6027ff] text-[#eef0f4] font-semibold">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#eef0f4]" />
                        {selected.status}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-[#eef0f4] leading-tight">
                      {selected.title}
                    </h3>

                    <p className="text-sm font-medium text-[#a78bfa]">{selected.category}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-[#eef0f4] hover:bg-[#6027ff] hover:border-[#6027ff] transition-colors cursor-pointer shrink-0"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Visual Preview Banner */}
                <ProjectVisualBanner project={selected} />

                {/* Summary */}
                <p className="text-sm sm:text-base text-[#eef0f4]/88 leading-relaxed">
                  {selected.summary}
                </p>

                {/* Key Contributions */}
                {selected.highlights.length > 0 && (
                  <div className="space-y-3 rounded-2xl bg-[#000000]/45 border border-[#eef0f4]/10 p-5">
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#a78bfa] font-semibold">
                      Key Contributions &amp; Architecture
                    </div>
                    <ul className="space-y-2.5">
                      {selected.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-3 text-sm text-[#eef0f4]/88 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6027ff] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Impact Callout */}
                {selected.impact && (
                  <div className="rounded-2xl bg-[#6027ff]/15 border border-[#6027ff]/40 p-5 text-sm text-[#eef0f4] leading-relaxed">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c4b5fd] font-semibold block mb-1.5">
                      Real-World Impact
                    </span>
                    {selected.impact}
                  </div>
                )}

                {/* Technologies */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#eef0f4]/55">
                    Technologies &amp; Methods
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-3 py-1 rounded-lg bg-[#000000]/65 border border-[#eef0f4]/15 text-[#eef0f4]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-5 border-t border-[#eef0f4]/12 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2.5">
                    {selected.github_url && (
                      <a
                        href={selected.github_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold btn-brand"
                      >
                        <Github className="w-4 h-4" /> GitHub Repository
                      </a>
                    )}
                    {selected.huggingface_url && (
                      <a
                        href={selected.huggingface_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold btn-brand"
                      >
                        <Mic className="w-4 h-4" /> Hugging Face Model
                      </a>
                    )}
                    {selected.dataset_url && (
                      <a
                        href={selected.dataset_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/10 border border-white/15 text-[#eef0f4] hover:bg-white/20 transition-colors"
                      >
                        <Database className="w-4 h-4 text-[#a78bfa]" /> Open Dataset
                      </a>
                    )}
                    {selected.live_url && (
                      <a
                        href={selected.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#eef0f4] text-[#000000] hover:bg-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 text-[#6027ff]" /> Live Deployment
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-[#eef0f4]/75 hover:text-[#eef0f4] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
