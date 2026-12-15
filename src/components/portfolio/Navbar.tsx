import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Menu, ShieldCheck, Terminal, X } from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface NavbarProps {
  profile: ProfileData;
}

const NAV_LINKS = [
  { href: '#capabilities', label: 'Focus' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#venture', label: 'JSOM TECH' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ profile }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <header className="fixed top-0 inset-x-0 z-50 theme-nav-bar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4">
        {/* CodeSpot Brand Lockup */}
        <a href="#top" className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6027ff] text-[#eef0f4] font-display font-extrabold text-sm shadow-[0_0_24px_rgba(96,39,255,0.55)] group-hover:bg-[#713eff] transition-colors">
            <Terminal className="w-4 h-4" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-display font-bold theme-ink-1 tracking-tight">
              {profile.full_name}
            </div>
            <div className="text-[10px] font-mono theme-accent uppercase tracking-wider">
              AI · Software · JSOM TECH
            </div>
          </div>
        </a>

        {/* Clean Centered Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-lg text-[13px] font-medium theme-ink-2 hover:text-[#6027ff] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href="/admin"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium theme-chip hover:border-[#6027ff] transition-colors"
            title="Admin Dashboard"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#6027ff]" />
            <span className="hidden md:inline">Admin</span>
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-brand"
          >
            Get in Touch
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl theme-chip cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Bottom Reading Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[#6027ff]"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t theme-border theme-section px-4 py-4 space-y-1 shadow-2xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium theme-ink-1 hover:bg-[#6027ff]/15 hover:text-[#6027ff]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
