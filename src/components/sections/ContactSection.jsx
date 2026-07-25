import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData.js';
import { TiltCard } from '../ui/TiltCard.jsx';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons.jsx';

// ─── EmailJS Credentials ───────────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and sign up
// 2. Add Gmail service  → copy Service ID  → paste below
// 3. Create email template → copy Template ID → paste below
// 4. Account → copy Public Key → paste below
const EMAILJS_SERVICE_ID  = 'service_g08wx3a';
const EMAILJS_TEMPLATE_ID = 'template_mjjrcbl';
const EMAILJS_PUBLIC_KEY  = 'Xz8UD7r2o60wxXYkx';
// ──────────────────────────────────────────────────────────────────────────

export function ContactSection() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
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
          from_name:  formData.name,
          from_email: formData.email,
          subject:    formData.subject || 'Portfolio Contact',
          message:    formData.message,
          to_email:   PERSONAL_INFO.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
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
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>Let's Build Together</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Get In <span className="gradient-text-purple-blue">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base mt-3">
            Have a project in mind, hiring opportunity, or technical inquiry? Send a message and let's connect!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Info & Social Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6 text-sm">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/80 border border-white/5 hover:border-purple-500/40 transition-colors group"
                >
                  <div className="p-3 rounded-xl bg-purple-600/20 text-purple-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Email Address</div>
                    <div className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/80 border border-white/5">
                  <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phone Number</div>
                    <div className="font-semibold text-white">{PERSONAL_INFO.phone}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/80 border border-white/5">
                  <div className="p-3 rounded-xl bg-cyan-600/20 text-cyan-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Location</div>
                    <div className="font-semibold text-white">{PERSONAL_INFO.location}</div>
                  </div>
                </div>
              </div>

              {/* Social Links Row */}
              <div className="pt-8 mt-8 border-t border-white/10">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Connect on Platforms
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-500/40 text-slate-200 hover:text-white font-semibold text-xs transition-colors"
                  >
                    <GithubIcon className="w-4 h-4 text-purple-400" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 border border-white/10 hover:border-blue-500/40 text-slate-200 hover:text-white font-semibold text-xs transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Send Message</h3>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 flex items-center gap-3 text-sm">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Message sent! I'll get back to you at <strong>{formData.email || 'your email'}</strong> very soon. 🎉</span>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 flex items-start gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900/90 text-sm text-white placeholder-slate-500 rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900/90 text-sm text-white placeholder-slate-500 rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Full-Time Opportunity / Project Discussion"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-900/90 text-sm text-white placeholder-slate-500 rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-900/90 text-sm text-white placeholder-slate-500 rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2.5 py-4 text-sm font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 rounded-xl transition-all shadow-xl shadow-purple-600/30 disabled:opacity-50"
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
