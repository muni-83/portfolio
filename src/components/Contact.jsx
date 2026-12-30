import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROFILE } from '../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
    if (status) setStatus('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setError('');
    setStatus(
      'Your email draft is ready! If your mail app did not open automatically, copy the message below or use the Email Me button.'
    );
    window.location.href = mailtoUrl;
  };

  const copyFormattedMessage = async () => {
    const text = `To: ${PROFILE.email}\nFrom: ${form.name || '(Your Name)'} <${
      form.email || '(Your Email)'
    }>\n\n${form.message}`;
    await handleCopy(text, 'draft');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="08"
          label="Contact"
          title="Let's build something"
          highlight="meaningful"
          subtitle="Open to internships, campus placement opportunities, collaborations, and AI/Data Science discussions. Feel free to reach out directly."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Info & Buttons */}
          <div className="reveal space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-white transition hover:text-violet-300"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phoneHref}`}
                    className="mt-0.5 block text-sm font-medium text-white transition hover:text-violet-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">{PROFILE.location}</p>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="glass-card rounded-2xl p-5">
              <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                Quick Links
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Me</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/12 px-4 py-2.5 text-xs font-semibold text-indigo-100 transition hover:border-indigo-400/60 hover:bg-indigo-500/22 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="reveal glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-white">
              Send a message
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Submitting validates your message and opens a pre-filled draft in your email app.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about an internship, placement role, or project collaboration..."
                  className="w-full resize-none rounded-xl border border-slate-700/80 bg-[#050a18]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-200"
                >
                  {error}
                </p>
              )}

              {status && (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
                >
                  <span className="max-w-md leading-relaxed">{status}</span>
                  <button
                    type="button"
                    onClick={copyFormattedMessage}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 font-medium text-emerald-100 transition hover:bg-emerald-500/25"
                  >
                    {copiedField === 'draft' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="btn-glow inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
