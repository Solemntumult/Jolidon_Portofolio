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
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#080B12] pt-20 pb-10 sm:pt-26"
    >
      {/* Subtle bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-[#4D8DFF]/[0.09] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left invitation & real contact links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#42D9E8]">
              <span>{contact.index}</span>
              <span className="h-px w-8 bg-[#4D8DFF]/45" />
              <span>{contact.eyebrow[lang]}</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F6FA]">
              {contact.title[lang]}{' '}
              <span className="bg-gradient-to-r from-[#4D8DFF] to-[#42D9E8] bg-clip-text text-transparent">
                {contact.accent[lang]}
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#9BA7B8]">
              {contact.subtitle[lang]}
            </p>

            {/* Primary contact rows */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.09] bg-[#101522] px-4 py-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-3 text-sm font-medium text-[#F4F6FA] transition-colors hover:text-[#42D9E8]"
                >
                  <Mail className="h-4 w-4 text-[#4D8DFF]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#151C2B] px-3 py-1.5 font-mono text-[10.5px] text-[#F4F6FA] transition-colors hover:border-[#42D9E8]/50"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        className="inline-flex items-center gap-1.5 text-[#42D9E8]"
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
                className="group flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#101522] px-4 py-3.5 text-sm text-[#F4F6FA] transition-colors hover:border-[#4D8DFF]/45"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#4D8DFF]" />
                  <span>{PROFILE.githubLabel}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9BA7B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#42D9E8]" />
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#101522] px-4 py-3.5 text-sm text-[#F4F6FA] transition-colors hover:border-[#4D8DFF]/45"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#4D8DFF]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BA7B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#42D9E8]" />
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="group flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#101522] px-4 py-3.5 text-sm text-[#F4F6FA] transition-colors hover:border-[#42D9E8]/45"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#42D9E8]" />
                    <span className="font-mono text-[13px]">{PROFILE.phone}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BA7B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#42D9E8]" />
                </a>
              </div>

              {PROFILE.cvUrl ? (
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#101522] px-4 py-3 text-sm text-[#F4F6FA] hover:border-[#42D9E8]/45"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#42D9E8]" />
                    CV (PDF)
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BA7B8]" />
                </a>
              ) : (
                <div className="flex items-center justify-between rounded-xl border border-dashed border-white/[0.1] bg-[#101522]/55 px-4 py-3 text-xs text-[#9BA7B8]">
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#9BA7B8]/70" />
                    CV (PDF)
                  </span>
                  <span className="font-mono text-[10px]">{contact.cvPending[lang]}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right quick mailto composer (transparent, no fake backend) */}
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
              className="rounded-2xl border border-white/[0.09] bg-[#101522] p-6 sm:p-7"
            >
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F4F6FA]">
                {contact.form.title[lang]}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9BA7B8]">
                {contact.form.note[lang]}
              </p>

              <div className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#9BA7B8]"
                    >
                      {contact.form.nameLabel[lang]}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={contact.form.namePlaceholder[lang]}
                      className="w-full rounded-lg border border-white/[0.1] bg-[#080B12] px-3.5 py-2.5 text-sm text-[#F4F6FA] placeholder-[#9BA7B8]/45 transition-colors focus:border-[#4D8DFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#9BA7B8]"
                    >
                      {contact.form.subjectLabel[lang]}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={contact.form.subjectPlaceholder[lang]}
                      className="w-full rounded-lg border border-white/[0.1] bg-[#080B12] px-3.5 py-2.5 text-sm text-[#F4F6FA] placeholder-[#9BA7B8]/45 transition-colors focus:border-[#4D8DFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#9BA7B8]"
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
                    className="w-full resize-none rounded-lg border border-white/[0.1] bg-[#080B12] px-3.5 py-2.5 text-sm text-[#F4F6FA] placeholder-[#9BA7B8]/45 transition-colors focus:border-[#4D8DFF] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4D8DFF] px-5 py-3 text-sm font-medium text-[#080B12] transition-all hover:bg-[#669EFF] hover:shadow-[0_0_24px_rgba(77,141,255,0.3)]"
                >
                  <Send className="h-4 w-4" />
                  <span>{contact.form.submit[lang]}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-[#9BA7B8]">
            {footer.text[lang]}
          </p>

          <a
            href="#accueil"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9BA7B8] transition-colors hover:text-[#42D9E8]"
          >
            <span>{footer.top[lang]}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
