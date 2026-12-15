import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Mail,
  Mic,
  Send,
  ShieldCheck,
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
      <section id="contact" className="theme-section py-24 sm:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Signature Midnight Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 midnight-card rounded-3xl p-8 sm:p-9 space-y-8"
            >
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#a78bfa]">
                  07 — Contact &amp; Collaboration
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#eef0f4]">
                  Start a{' '}
                  <span className="editorial-serif italic font-normal text-[#a78bfa]">
                    Conversation
                  </span>
                </h2>
                <p className="text-sm text-[#eef0f4]/72 leading-relaxed">
                  Open to AI/ML research collaborations, Somali NLP &amp; speech datasets, speaking
                  &amp; university workshops, and software builds through JSOM TECH.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Personal Email', value: profile.personal_email, icon: Mail },
                  { label: 'JSOM TECH Inquiries', value: profile.company_email, icon: Globe },
                ].map((ch) => (
                  <div
                    key={ch.label}
                    className="rounded-2xl bg-[#000000]/55 border border-[#eef0f4]/10 p-4 flex items-center justify-between gap-3"
                  >
                    <a
                      href={`mailto:${ch.value}`}
                      className="flex items-center gap-3.5 min-w-0 group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#6027ff] flex items-center justify-center text-[#eef0f4] shrink-0">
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

              <div className="pt-4 border-t border-[#eef0f4]/10 space-y-3">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#eef0f4]/50">
                  Verified Presence
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.github_url && (
                    <a
                      href={profile.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                  )}
                  {profile.huggingface_url && (
                    <a
                      href={profile.huggingface_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                    >
                      <Mic className="w-3.5 h-3.5" /> Hugging Face
                    </a>
                  )}
                  {profile.company_url && (
                    <a
                      href={profile.company_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                    >
                      jsomtech.com <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {profile.linkedin_url && (
                    <a
                      href={profile.linkedin_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                    >
                      LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {profile.x_url && (
                    <a
                      href={profile.x_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#000000]/60 border border-[#eef0f4]/12 text-[#eef0f4] hover:border-[#6027ff] transition-colors"
                    >
                      X <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Right Theme-Adaptive Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                className="theme-card rounded-3xl p-7 sm:p-10 space-y-5"
              >
                <div className="pb-4 border-b theme-border">
                  <h3 className="text-2xl font-bold theme-ink-1">Send a Direct Message</h3>
                  <p className="text-xs theme-ink-3 mt-1">
                    Messages are routed directly through Node.js &amp; Supabase to Ayuob&apos;s Admin
                    Dashboard.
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
                    placeholder="Research Collaboration · Software Project · Speaking"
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
                    placeholder="Tell me about your research, project, or opportunity..."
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* Architectural Footer */}
      <footer className="border-t border-[#eef0f4]/10 bg-[#000000] text-[#eef0f4] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#eef0f4]/55">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6027ff] font-display font-extrabold text-[#eef0f4] text-xs">
              {profile.monogram || 'AA'}
            </span>
            <div>
              <div className="text-sm font-semibold text-[#eef0f4]">{profile.full_name}</div>
              <div className="text-xs text-[#eef0f4]/50">
                {profile.current_location} · Astro, React, Three.js, Node.js, Supabase, Bootstrap &amp; Tailwind CSS
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[#eef0f4]/75 hover:text-[#eef0f4] transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#a78bfa]" />
              Admin CMS
            </a>
            <span>&copy; {new Date().getFullYear()} {profile.full_name}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
