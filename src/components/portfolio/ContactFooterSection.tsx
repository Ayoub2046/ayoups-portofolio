import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Globe,
  Mail,
  Mic,
  Send,
  Terminal,
} from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';

interface ContactFooterSectionProps {
  profile: ProfileData;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({ profile }) => {
  const [form, setForm] = useState({
    sender_name: '',
    sender_email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const copyEmail = (email: string) => {
    navigator.clipboard?.writeText(email).catch(() => null);
    setCopied(email);
    window.setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Could not send your message.' });
      } else {
        setFeedback({
          type: 'success',
          text: 'Message delivered directly to Ayuob’s Admin Inbox. Thank you for reaching out.',
        });
        setForm({ sender_name: '', sender_email: '', subject: '', message: '' });
      }
    } catch {
      setFeedback({ type: 'error', text: 'Network error. Please try emailing directly.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className="theme-section py-24 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* CodeSpot Signature Glowing Conversion CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="cs-cta-banner rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono uppercase tracking-widest text-[#a78bfa] font-semibold">
                Available for Collaborations
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#eef0f4] leading-tight">
                Have an AI Research Idea or Software Project to Build?
              </h2>
              <p className="text-sm sm:text-base text-[#eef0f4]/75 leading-relaxed">
                Whether it&apos;s Somali NLP &amp; speech technology, climate ML research, university
                workshops, or a digital platform through JSOM TECH — let&apos;s build it together.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`mailto:${profile.personal_email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold btn-brand"
              >
                Email Ayuob Directly
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={profile.company_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[#eef0f4] text-[#000000] hover:bg-white transition-colors"
              >
                Visit JSOM TECH
                <ArrowUpRight className="w-4 h-4 text-[#6027ff]" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form & Verified Channels */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 midnight-card rounded-2xl p-7 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#a78bfa]">
                  Direct Channels
                </span>
                <h3 className="text-2xl font-display font-bold text-[#eef0f4]">
                  Connect with {profile.full_name}
                </h3>
                <p className="text-sm text-[#eef0f4]/70">
                  Based in {profile.current_location} · Open globally for remote collaboration and
                  African AI research partnerships.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Personal Email', value: profile.personal_email, icon: Mail },
                  { label: 'JSOM TECH Inquiries', value: profile.company_email, icon: Globe },
                ].map((ch) => (
                  <div
                    key={ch.label}
                    className="rounded-xl bg-[#000000]/55 border border-[#eef0f4]/10 p-3.5 flex items-center justify-between gap-3"
                  >
                    <a
                      href={`mailto:${ch.value}`}
                      className="flex items-center gap-3 min-w-0 group"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#6027ff] flex items-center justify-center text-[#eef0f4] shrink-0">
                        <ch.icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#eef0f4]/50">
                          {ch.label}
                        </div>
                        <div className="text-sm font-semibold text-[#eef0f4] group-hover:text-[#a78bfa] transition-colors truncate">
                          {ch.value}
                        </div>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => copyEmail(ch.value)}
                      className="p-2 rounded-lg bg-[#130c2d] border border-[#eef0f4]/12 text-[#eef0f4]/70 hover:text-[#eef0f4] cursor-pointer shrink-0"
                      title="Copy email address"
                    >
                      {copied === ch.value ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#eef0f4]/10 flex flex-wrap gap-2">
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" /> GitHub
                  </a>
                )}
                {profile.huggingface_url && (
                  <a
                    href={profile.huggingface_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                  >
                    <Mic className="w-3.5 h-3.5" /> Hugging Face
                  </a>
                )}
                {profile.company_url && (
                  <a
                    href={profile.company_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                  >
                    jsomtech.com <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {profile.x_url && (
                  <a
                    href={profile.x_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                  >
                    X <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="cs-card rounded-2xl p-7 sm:p-9 space-y-5">
                <div className="pb-4 border-b theme-border">
                  <h3 className="text-xl font-bold theme-ink-1">Send a Direct Message</h3>
                  <p className="text-xs theme-ink-3 mt-1">
                    Persisted securely via Node.js &amp; Supabase straight to your Admin Inbox.
                  </p>
                </div>

                {feedback && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm border ${
                      feedback.type === 'success'
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-500'
                        : 'bg-rose-500/15 border-rose-400/40 text-rose-500'
                    }`}
                  >
                    {feedback.text}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-mono uppercase tracking-wider theme-ink-2 font-semibold"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.sender_name}
                      onChange={(e) => setForm({ ...form, sender_name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl theme-input text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-mono uppercase tracking-wider theme-ink-2 font-semibold"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.sender_email}
                      onChange={(e) => setForm({ ...form, sender_email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-xl theme-input text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-mono uppercase tracking-wider theme-ink-2 font-semibold"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="AI Research · JSOM TECH Software Build · Speaking"
                    className="w-full px-4 py-3 rounded-xl theme-input text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-mono uppercase tracking-wider theme-ink-2 font-semibold"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your research, project, or collaboration..."
                    className="w-full px-4 py-3 rounded-xl theme-input text-sm resize-y"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm btn-brand disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CodeSpot 4-Column Multi-Column Tech Footer */}
      <footer className="border-t border-[#eef0f4]/10 bg-[#000000] text-[#eef0f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6027ff] text-[#eef0f4]">
                <Terminal className="w-4 h-4" />
              </span>
              <div>
                <div className="font-display font-bold text-sm text-[#eef0f4]">
                  {profile.full_name}
                </div>
                <div className="text-[10px] font-mono text-[#a78bfa]">
                  {profile.current_location}
                </div>
              </div>
            </div>
            <p className="text-xs text-[#eef0f4]/60 leading-relaxed">
              Software developer, AI/ML researcher, ICT educator, and Founder of JSOM TECH building
              intelligent technology from Somalia for Africa.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              Navigation
            </div>
            <ul className="space-y-2 text-xs text-[#eef0f4]/70">
              <li><a href="#capabilities" className="hover:text-[#eef0f4]">Core Disciplines</a></li>
              <li><a href="#projects" className="hover:text-[#eef0f4]">Selected Projects</a></li>
              <li><a href="#research" className="hover:text-[#eef0f4]">3D Research Lab &amp; Paper</a></li>
              <li><a href="#about" className="hover:text-[#eef0f4]">Biography &amp; Education</a></li>
              <li><a href="#experience" className="hover:text-[#eef0f4]">Experience &amp; Honors</a></li>
              <li><a href="#cv" className="hover:text-[#eef0f4]">Curriculum Vitae (CV)</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              Flagship Work
            </div>
            <ul className="space-y-2 text-xs text-[#eef0f4]/70">
              <li>
                <a href="https://huggingface.co/Ayoubadanabdi/SOMALITTS" target="_blank" rel="noreferrer" className="hover:text-[#eef0f4]">
                  CaawiyeAI · Somali TTS
                </a>
              </li>
              <li>
                <a href="https://github.com/Ayoub2046/Climent-Action-Change" target="_blank" rel="noreferrer" className="hover:text-[#eef0f4]">
                  Climate Risk Prediction AI
                </a>
              </li>
              <li>
                <a href="https://github.com/Jsomtech/E-MADAARIS" target="_blank" rel="noreferrer" className="hover:text-[#eef0f4]">
                  E-MADAARIS School SaaS
                </a>
              </li>
              <li>
                <a href="https://contributions.zustbaidoa.net" target="_blank" rel="noreferrer" className="hover:text-[#eef0f4]">
                  Keydso Maanta PWA
                </a>
              </li>
              <li>
                <a href="https://jsomtech.com" target="_blank" rel="noreferrer" className="hover:text-[#eef0f4]">
                  JSOM TECH
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#a78bfa]">
              Curriculum Vitae &amp; Stack
            </div>
            <p className="text-xs text-[#eef0f4]/60 leading-relaxed">
              Built with Astro, React, Three.js, Node.js, Supabase, Bootstrap 5 &amp; Tailwind CSS.
            </p>
            <a
              href={profile.cv_url || '/api/cv/download?format=doc'}
              download
              target={profile.cv_url ? '_blank' : undefined}
              rel={profile.cv_url ? 'noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#130c2d] border border-[#6027ff]/45 text-[#eef0f4] hover:bg-[#6027ff] transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              Download CV Document
            </a>
          </div>
        </div>

        <div className="border-t border-[#eef0f4]/10 py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#eef0f4]/45">
            <span>&copy; {new Date().getFullYear()} {profile.full_name}. All rights reserved.</span>
            <span>Howshaada Ku Aamin Jiil Dhisan · JSOM TECH</span>
          </div>
        </div>
      </footer>
    </>
  );
};
