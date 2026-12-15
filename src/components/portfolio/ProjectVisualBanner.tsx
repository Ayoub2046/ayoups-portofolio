import React from 'react';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectVisualBannerProps {
  project: ProjectItem;
}

export const ProjectVisualBanner: React.FC<ProjectVisualBannerProps> = ({ project }) => {
  if (project.image_url) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#eef0f4]/10 bg-[#000000]">
        <img
          src={project.image_url}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const key = `${project.slug} ${project.category}`.toLowerCase();

  // Climate AI Telemetry Graphic
  if (key.includes('climate')) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#6027ff]/25 bg-gradient-to-br from-[#130c2d] via-[#090517] to-[#000000] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#eef0f4]/60">
          <span className="text-[#a78bfa]">OPEN-METEO · XGBOOST</span>
          <span>RISK FORECAST</span>
        </div>
        <svg viewBox="0 0 320 90" className="w-full h-24 overflow-visible">
          <defs>
            <linearGradient id="climFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6027ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6027ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 72 Q 40 58, 70 62 T 140 34 T 215 22 T 280 42 L 320 26 L 320 90 L 0 90 Z"
            fill="url(#climFill)"
          />
          <path
            d="M0 72 Q 40 58, 70 62 T 140 34 T 215 22 T 280 42 L 320 26"
            fill="none"
            stroke="#eef0f4"
            strokeWidth="2"
          />
          <circle cx="215" cy="22" r="4.5" fill="#6027ff" stroke="#eef0f4" strokeWidth="2" />
          <circle cx="140" cy="34" r="3.5" fill="#a78bfa" />
        </svg>
        <div className="flex justify-between text-[10px] font-mono text-[#eef0f4]/50">
          <span>TEMP ANOMALY</span>
          <span>DROUGHT INDEX</span>
          <span>RAINFALL</span>
        </div>
      </div>
    );
  }

  // Academic Research Paper Graphic
  if (key.includes('research') || key.includes('digital-inclusion')) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#eef0f4]/15 bg-gradient-to-br from-[#130c2d] to-[#000000] p-4 flex items-center justify-center">
        <div className="w-56 rounded-xl bg-[#eef0f4] text-[#130c2d] p-4 shadow-2xl transform -rotate-1">
          <div className="text-[8px] font-mono uppercase tracking-widest text-[#6027ff] font-bold">
            JETIR · JULY 2025
          </div>
          <div
            className="text-xs font-semibold leading-tight mt-1 text-[#000000]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Internet Connectivity &amp; Digital Inclusion in Baidoa
          </div>
          <div className="mt-2.5 space-y-1">
            <div className="h-1 w-full rounded bg-[#130c2d]/20" />
            <div className="h-1 w-4/5 rounded bg-[#130c2d]/20" />
            <div className="h-1 w-3/5 rounded bg-[#6027ff]/40" />
          </div>
        </div>
      </div>
    );
  }

  // School SaaS / E-MADAARIS Mini Dashboard Graphic
  if (key.includes('madaaris') || key.includes('saas') || key.includes('school')) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#6027ff]/25 bg-gradient-to-br from-[#130c2d] to-[#000000] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#6027ff]" />
            <span className="w-2 h-2 rounded-full bg-[#eef0f4]/30" />
            <span className="w-2 h-2 rounded-full bg-[#eef0f4]/30" />
          </div>
          <span className="text-[10px] font-mono text-[#a78bfa]">MULTI-SCHOOL SAAS</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          {['Students', 'Attendance', 'Finance'].map((m, idx) => (
            <div
              key={m}
              className="rounded-lg bg-[#000000]/65 border border-[#eef0f4]/10 p-2.5 space-y-1.5"
            >
              <div className="text-[9px] font-mono text-[#eef0f4]/50">{m}</div>
              <div className="h-2 w-10 rounded bg-[#6027ff]/70" />
              <div
                className="h-1 rounded bg-[#eef0f4]/25"
                style={{ width: `${70 + idx * 12}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-[#eef0f4]/50">
          <span>REACT · NODE · SUPABASE</span>
          <span className="text-[#eef0f4]">JSOM TECH</span>
        </div>
      </div>
    );
  }

  // FinTech / Keydso Maanta Contributions Graphic
  if (key.includes('keydso') || key.includes('fintech') || key.includes('contributions')) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#6027ff]/25 bg-gradient-to-br from-[#130c2d] to-[#000000] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#a78bfa]">
          <span>ZUST BAIDOA · LIVE PWA</span>
          <span className="text-[#eef0f4]">DEPLOYED</span>
        </div>
        <div className="flex items-end gap-2 h-20 px-1">
          {[35, 52, 48, 72, 65, 88, 76, 95].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-[#6027ff]/40 to-[#6027ff]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="text-[10px] font-mono text-[#eef0f4]/55">
          contributions.zustbaidoa.net
        </div>
      </div>
    );
  }

  // Default Sleek Tech Architecture Graphic
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#eef0f4]/10 bg-gradient-to-br from-[#130c2d] via-[#0b061d] to-[#000000] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#a78bfa]">
        <span>SYSTEM #{project.number_label}</span>
        <span>{project.status.toUpperCase()}</span>
      </div>
      <div className="flex items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-[#6027ff]/25 border border-[#6027ff]/50 flex items-center justify-center font-display font-bold text-xl text-[#eef0f4] shadow-[0_0_35px_rgba(96,39,255,0.4)]">
          {project.number_label}
        </div>
      </div>
      <div className="text-[10px] font-mono text-[#eef0f4]/50 truncate">{project.category}</div>
    </div>
  );
};
