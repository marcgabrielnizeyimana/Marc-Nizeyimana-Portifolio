'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '@/lib/profile-data';
import { validateContactInput } from '@/lib/projects-logic';
import { ScrollAssemble } from './motion/InteractiveMotion';

interface SubmissionResult {
  emailSent: boolean;
  message: string;
  mailtoUrl: string;
}

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitResult(null);

    const validation = validateContactInput({ name, email, subject, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(data.error || 'Could not submit inquiry.');
        return;
      }

      setSubmitResult({
        emailSent: Boolean(data.emailSent),
        message: data.message,
        mailtoUrl: data.mailtoUrl,
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setSubmitError('Network error while submitting form.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 overflow-x-hidden border-t border-[#DCE1E4] bg-[#ECF0F3] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-6 lg:col-span-5">
            <ScrollAssemble direction="top" distance={60} delay={0}>
              <p className="text-xs font-medium tracking-wider text-[#FF014F]">Contact</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1E2125] sm:text-4xl">
                Contact With Me
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3C3E41] sm:text-base">
                Available for remote Data Analyst roles, Web Development engagements, and
                technical collaborations.
              </p>
            </ScrollAssemble>

            <div className="space-y-4">
              {/* Email Card */}
              <ScrollAssemble direction="left" distance={100} delay={0.04}>
                <div className="neu-surface rounded-2xl p-5">
                  <div className="text-xs font-medium text-[#64748B]">Email</div>
                  <div className="mt-1 break-all font-mono text-sm font-medium text-[#1E2125]">
                    {PROFILE_DATA.contact.email}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      href={`mailto:${PROFILE_DATA.contact.email}`}
                      className="neu-button-rose inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Send Email</span>
                    </motion.a>
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={handleCopyEmail}
                      className="neu-surface-sm inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-[#1E2125] hover:text-[#FF014F]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
                          <span>Copy Address</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </ScrollAssemble>

              {/* LinkedIn & GitHub Links */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                <ScrollAssemble direction="left" distance={100} delay={0.1}>
                  <motion.a
                    whileHover={{ y: -3 }}
                    href={PROFILE_DATA.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-surface flex min-h-[56px] items-center justify-between rounded-xl px-5 py-3 text-sm font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                      <span>LinkedIn Profile</span>
                    </span>
                    <ExternalLink className="h-4 w-4 text-[#64748B]" strokeWidth={1.5} />
                  </motion.a>
                </ScrollAssemble>

                <ScrollAssemble direction="left" distance={100} delay={0.16}>
                  <motion.a
                    whileHover={{ y: -3 }}
                    href={PROFILE_DATA.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-surface flex min-h-[56px] items-center justify-between rounded-xl px-5 py-3 text-sm font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
                  >
                    <span className="flex items-center gap-3">
                      <Github className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                      <span>GitHub Profile</span>
                    </span>
                    <ExternalLink className="h-4 w-4 text-[#64748B]" strokeWidth={1.5} />
                  </motion.a>
                </ScrollAssemble>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ScrollAssemble direction="right" distance={120} delay={0.08}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="neu-surface space-y-4 rounded-2xl p-6 sm:p-8"
            >
              <h3 className="text-lg font-bold text-[#1E2125]">Send a Message</h3>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-800"
                >
                  {submitError}
                </div>
              )}

              {submitResult && (
                <div
                  role="status"
                  className="space-y-3 rounded-xl border border-[#FF014F]/25 bg-white p-4 text-xs text-[#1E2125]"
                >
                  <p className="leading-relaxed">{submitResult.message}</p>
                  {!submitResult.emailSent && (
                    <a
                      href={submitResult.mailtoUrl}
                      className="neu-button-rose inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Open in Email Client</span>
                    </a>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#3C3E41]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="neu-inset mt-1.5 min-h-[42px] w-full rounded-lg px-3.5 text-sm text-[#1E2125] placeholder:text-[#64748B] focus:outline-2 focus:outline-[#FF014F]"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#3C3E41]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="neu-inset mt-1.5 min-h-[42px] w-full rounded-lg px-3.5 text-sm text-[#1E2125] placeholder:text-[#64748B] focus:outline-2 focus:outline-[#FF014F]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#3C3E41]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role inquiry or project scope"
                  className="neu-inset mt-1.5 min-h-[42px] w-full rounded-lg px-3.5 text-sm text-[#1E2125] placeholder:text-[#64748B] focus:outline-2 focus:outline-[#FF014F]"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#3C3E41]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the opportunity or project..."
                  className="neu-inset mt-1.5 w-full rounded-lg p-3.5 text-sm text-[#1E2125] placeholder:text-[#64748B] focus:outline-2 focus:outline-[#FF014F]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                )}
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={submitting}
                className="neu-button-rose inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" strokeWidth={1.6} />
                <span>{submitting ? 'Submitting...' : 'Submit Inquiry'}</span>
              </motion.button>

              <div className="flex items-start gap-2 pt-2 text-xs leading-relaxed text-[#64748B]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF014F]" strokeWidth={1.5} />
                <span>
                  Backend delivery note: Inquiries are validated and logged server-side via{' '}
                  <code className="font-semibold text-[#1E2125]">/api/contact</code>. Set{' '}
                  <code className="font-semibold text-[#1E2125]">RESEND_API_KEY</code> in your
                  environment to forward emails automatically, or use the direct email / mailto
                  link.
                </span>
              </div>
            </form>
            </ScrollAssemble>
          </div>
        </div>
      </div>
    </section>
  );
}
