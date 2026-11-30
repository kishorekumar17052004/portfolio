import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons.jsx';

// EmailJS Credentials (preserved)
const EMAILJS_SERVICE_ID = 'service_g08wx3a';
const EMAILJS_TEMPLATE_ID = 'template_mjjrcbl';
const EMAILJS_PUBLIC_KEY = 'Xz8UD7r2o60wxXYkx';

export function ContactSection() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setError('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || 'Portfolio Contact',
          message: formData.message,
          to_email: PERSONAL_INFO.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      setSubmittedEmail(formData.email);
      setSubmitted(true);
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 7000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Failed to send message. Please email me directly at ' + PERSONAL_INFO.email);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Get In <span className="gradient-text-accent">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base mt-2.5">
            Available for full-time frontend and MERN developer roles, freelance engineering, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <TiltCard className="glass-card rounded-2xl p-6 sm:p-7 border border-white/[0.08]">
              <h3 className="font-display text-lg font-bold text-white mb-5">Contact Details</h3>

              <div className="space-y-3.5 text-xs font-mono">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#070B14] border border-white/[0.07] hover:border-indigo-400/40 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/12 text-indigo-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">Email</div>
                    <div className="font-sans text-xs sm:text-sm font-medium text-slate-100 group-hover:text-indigo-300 transition-colors truncate">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#070B14] border border-white/[0.07] hover:border-sky-400/40 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-sky-500/12 text-sky-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">Phone</div>
                    <div className="font-sans text-xs sm:text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                      {PERSONAL_INFO.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#070B14] border border-white/[0.07]">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/12 text-cyan-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">Location</div>
                    <div className="font-sans text-xs sm:text-sm font-medium text-slate-100">{PERSONAL_INFO.location}</div>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.07]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Developer Profiles
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#070B14] border border-white/[0.08] hover:border-white/25 text-slate-200 hover:text-white font-medium text-xs transition-colors"
                  >
                    <GithubIcon className="w-4 h-4 text-slate-300" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#070B14] border border-white/[0.08] hover:border-white/25 text-slate-200 hover:text-white font-medium text-xs transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard className="glass-card rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
              <h3 className="font-display text-lg font-bold text-white mb-5">Send a Message</h3>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-5 p-3.5 rounded-xl bg-emerald-500/12 border border-emerald-400/30 text-emerald-200 flex items-center gap-2.5 text-xs"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Message sent successfully. I will reply to{' '}
                    <strong>{submittedEmail || 'your email'}</strong> promptly.
                  </span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 rounded-xl bg-rose-500/12 border border-rose-400/30 text-rose-200 flex items-start gap-2.5 text-xs"
                >
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="text-xs font-mono text-slate-200">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Aravind Krishnan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#070B14] text-sm text-white placeholder-slate-400 rounded-xl px-3.5 py-2.5 border border-white/[0.12] focus:outline-none focus:border-indigo-400 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="text-xs font-mono text-slate-200">
                      Your Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. aravind@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#070B14] text-sm text-white placeholder-slate-400 rounded-xl px-3.5 py-2.5 border border-white/[0.12] focus:outline-none focus:border-indigo-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-slate-200">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. Frontend Developer Role / Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#070B14] text-sm text-white placeholder-slate-400 rounded-xl px-3.5 py-2.5 border border-white/[0.12] focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-xs font-mono text-slate-200">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Describe your project, team opportunity, or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#070B14] text-sm text-white placeholder-slate-400 rounded-xl px-3.5 py-2.5 border border-white/[0.12] focus:outline-none focus:border-indigo-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] rounded-xl transition-all shadow-md shadow-indigo-600/25 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
