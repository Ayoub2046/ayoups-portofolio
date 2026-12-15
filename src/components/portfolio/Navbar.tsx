import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, ShieldCheck, X } from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface NavbarProps {
  profile: ProfileData;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Work' },
  { href: '#research', label: 'Research' },
  { href: '#experience', label: 'Experience' },
  { href: '#venture', label: 'JSOM TECH' },
  { href: '#skills', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ profile }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#6027ff] via-[#a78bfa] to-[#6027ff]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div
          className={`pointer-events-auto mx-auto transition-all duration-300 flex items-center justify-between gap-3 rounded-2xl px-4 sm:px-5 h-14 ${
            scrolled
              ? 'max-w-5xl theme-nav-dock'
              : 'max-w-7xl bg-transparent border border-transparent'
          }`}
        >
          {/* Brand Monogram */}
          <a href="#top" className="flex items-center gap-3 group">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6027ff] text-[#eef0f4] font-display font-extrabold text-xs tracking-tight shadow-[0_0_20px_rgba(96,39,255,0.5)] group-hover:bg-[#723dff] transition-colors">
              {profile.monogram || 'AA'}
            </span>
            <span className="hidden sm:inline text-sm font-semibold theme-ink-1 tracking-tight">
              {profile.full_name}
            </span>
          </a>

          {/* Center Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-[13px] font-medium theme-ink-2 hover:text-[#6027ff] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Light/Dark Switch + Admin + CTA */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium theme-chip hover:border-[#6027ff] transition-colors"
              title="Open Admin CMS"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#6027ff]" />
              <span className="hidden md:inline">Admin</span>
            </a>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-semibold btn-brand"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-3.5 h-3.5" />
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

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden mt-2 rounded-2xl theme-nav-dock p-3 space-y-1">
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
      </div>
    </header>
  );
};
