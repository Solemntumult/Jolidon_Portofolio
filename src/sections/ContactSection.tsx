import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, type Lang } from '../data/profile';
import { fadeUp, VIEWPORT_ONCE } from '../lib/motion';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const { contact, footer } = PROFILE;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const el = document.createElement('textarea');
      el.value = PROFILE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || (lang === 'fr' ? 'Prise de contact — Portfolio' : 'Contact — Portfolio')
    );
    const bodyText = [
      name.trim() ? `${lang === 'fr' ? 'De' : 'From'}: ${name.trim()}` : '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');
    const mailBody = encodeURIComponent(bodyText);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-slate-900/10 bg-[#FFFFFF] pt-20 pb-10 sm:pt-26"
    >
      {/* Subtle bottom wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-[#1D4ED8]/[0.045] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left invitation & contact links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E7490]">
              <span>{contact.index}</span>
              <span className="h-px w-8 bg-[#1D4ED8]/45" />
              <span>{contact.eyebrow[lang]}</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0F172A]">
              {contact.title[lang]}{' '}
              <span className="bg-gradient-to-r from-[#1D4ED8] to-[#0E7490] bg-clip-text text-transparent">
                {contact.accent[lang]}
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#475569]">
              {contact.subtitle[lang]}
            </p>

            {/* Primary contact rows */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-900/10 bg-[#F8F9FC] px-4 py-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-3 text-sm font-medium text-[#0F172A] transition-colors hover:text-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4 text-[#1D4ED8]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-900/12 bg-white px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#0F172A] shadow-xs transition-colors hover:border-[#1D4ED8]/45"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        className="inline-flex items-center gap-1.5 text-[#0E7490]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {contact.copied[lang]}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {contact.copyEmail[lang]}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-slate-900/10 bg-[#F8F9FC] px-4 py-3.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8]/45"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#1D4ED8]" />
                  <span>{PROFILE.githubLabel}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" />
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-slate-900/10 bg-[#F8F9FC] px-4 py-3.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8]/45"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#1D4ED8]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" />
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="group flex items-center justify-between rounded-xl border border-slate-900/10 bg-[#F8F9FC] px-4 py-3.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0E7490]/45"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#0E7490]" />
                    <span className="font-mono text-[13px]">{PROFILE.phone}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0E7490]" />
                </a>
              </div>

              {PROFILE.cvUrl ? (
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-900/10 bg-[#F8F9FC] px-4 py-3 text-sm font-medium text-[#0F172A] hover:border-[#1D4ED8]/45"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#0E7490]" />
                    CV (PDF)
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
                </a>
              ) : (
                <p className="flex items-center gap-2.5 px-1 pt-1 text-xs text-[#64748B]">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[#0E7490]" />
                  <span>{contact.cvNote[lang]}</span>
                </p>
              )}
            </div>
          </motion.div>

          {/* Right quick mailto composer */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0.12}
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-900/10 bg-[#F8F9FC] p-6 shadow-[0_4px_20px_rgba(15,23,42,0.03)] sm:p-7"
            >
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#0F172A]">
                {contact.form.title[lang]}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                {contact.form.note[lang]}
              </p>

              <div className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#475569]"
                    >
                      {contact.form.nameLabel[lang]}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={contact.form.namePlaceholder[lang]}
                      className="w-full rounded-lg border border-slate-900/12 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#475569]"
                    >
                      {contact.form.subjectLabel[lang]}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={contact.form.subjectPlaceholder[lang]}
                      className="w-full rounded-lg border border-slate-900/12 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#475569]"
                  >
                    {contact.form.messageLabel[lang]}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={contact.form.messagePlaceholder[lang]}
                    className="w-full resize-none rounded-lg border border-slate-900/12 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 transition-colors focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-medium text-white shadow-[0_6px_18px_rgba(15,23,42,0.12)] transition-all hover:bg-[#1D4ED8]"
                >
                  <Send className="h-4 w-4" />
                  <span>{contact.form.submit[lang]}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-slate-900/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-[#64748B]">
            {footer.text[lang]}
          </p>

          <a
            href="#accueil"
            className="group inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#475569] transition-colors hover:text-[#1D4ED8]"
          >
            <span>{footer.top[lang]}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
