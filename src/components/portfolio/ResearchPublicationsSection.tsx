import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import type { PublicationItem, ResearchInterestItem } from '@/types/portfolio';
import { Research3DScene } from '@/components/three/Research3DScene';

interface ResearchPublicationsSectionProps {
  researchInterests: ResearchInterestItem[];
  publications: PublicationItem[];
}

export const ResearchPublicationsSection: React.FC<ResearchPublicationsSectionProps> = ({
  researchInterests,
  publications,
}) => {
  return (
    <section id="research" className="py-24 sm:py-32 relative bg-[#130c2d] text-[#eef0f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
        >
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#a78bfa]">
              03 — Scientific Inquiry &amp; Interactive 3D Lab
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#eef0f4] mt-3">
              Research Interests &amp;{' '}
              <span className="editorial-serif italic font-normal text-[#a78bfa]">Publications</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#eef0f4]/70 leading-relaxed">
            Emerging research direction at the intersection of machine learning, low-resource
            Somali language technology, climate modeling, and computational neuroscience.
          </p>
        </motion.div>

        {/* Full-Width 3D Interactive Research Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <Research3DScene />
        </motion.div>

        {/* Academic Publications — Crisp #eef0f4 Printed Paper Sheet floating over #130c2d */}
        <div className="space-y-6">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#a78bfa]">
            Peer-Reviewed &amp; Academic Publications
          </div>

          {publications.map((pub) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-[#eef0f4] text-[#130c2d] p-7 sm:p-10 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)] grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6027ff] text-[#eef0f4] font-semibold">
                    {pub.status}
                  </span>
                  <span className="text-[#130c2d]/70 font-semibold">{pub.published_date}</span>
                  <span className="text-[#130c2d]/35">/</span>
                  <span className="text-[#6027ff] font-semibold">{pub.venue}</span>
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#000000] leading-snug"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {pub.title}
                </h3>

                <p className="text-sm sm:text-base text-[#130c2d]/80 leading-relaxed">
                  {pub.abstract}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {pub.research_areas.map((area) => (
                    <span
                      key={area}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white border border-[#130c2d]/12 text-[#130c2d]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-[#130c2d]/12 lg:pl-8 flex flex-col justify-between gap-6">
                <dl className="space-y-4 text-xs">
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#130c2d]/50">Author(s)</dt>
                    <dd className="text-sm text-[#000000] font-semibold mt-1">{pub.authors}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-[#130c2d]/50">
                      Journal / Issue
                    </dt>
                    <dd className="text-sm text-[#130c2d]/80 mt-1">
                      {pub.volume_issue || pub.published_date}
                    </dd>
                  </div>
                  {pub.doi && (
                    <div>
                      <dt className="font-mono uppercase tracking-wider text-[#130c2d]/50">DOI</dt>
                      <dd className="font-mono text-[#6027ff] mt-1 break-all">{pub.doi}</dd>
                    </div>
                  )}
                </dl>

                {pub.publication_url ? (
                  <a
                    href={pub.publication_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold btn-brand"
                  >
                    <FileText className="w-4 h-4" />
                    Read Official Publication
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="rounded-xl bg-white border border-[#130c2d]/10 px-4 py-3 text-[11px] font-mono text-[#130c2d]/65">
                    Published in JETIR · Official URL &amp; DOI editable in /admin
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Clean 3-Column Research Directions Index */}
        <div className="space-y-6">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#a78bfa]">
            Research Agenda ({researchInterests.length} Active Areas)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#eef0f4]/12 rounded-2xl overflow-hidden bg-[#000000]/45">
            {researchInterests.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.04 }}
                className="p-6 hover:bg-[#6027ff]/15 border-r border-b border-[#eef0f4]/12 transition-colors space-y-2.5"
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                  <span className="text-[#a78bfa]">{item.domain}</span>
                  <span className="text-[#eef0f4]/30">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h4 className="text-base font-semibold text-[#eef0f4]">{item.title}</h4>
                <p className="text-xs sm:text-sm text-[#eef0f4]/65 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
