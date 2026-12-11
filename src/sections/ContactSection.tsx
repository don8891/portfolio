import React, { useState } from 'react';
import { PERSONAL_CONTENT } from '../data/content';
import { SuccessModal } from '../components/SuccessModal';
import { Mail, MapPin, Send, Github, Linkedin, Copy, Check } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_CONTENT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccessModalOpen(true);
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Section"
      className="relative min-h-screen w-full py-28 px-4 sm:px-8 lg:px-12 z-10 border-t border-hairline/60"
    >
      <div className="max-w-7xl mx-auto">
        {/* Giant Editorial Header with Intentional Spacing */}
        <div className="mb-16">
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-mono text-xs tracking-editorial text-red-light uppercase font-semibold">
              05 // TRANSMISSION
            </span>
            <div className="h-px flex-1 bg-hairline/60" />
          </div>
          <h2 className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-normal text-cream uppercase leading-tight">
            <span>LET'S BUILD</span>
            <span className="text-red">SOMETHING</span>
            <span>INTELLIGENT.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted max-w-2xl font-medium leading-relaxed">
            {PERSONAL_CONTENT.contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contacts & Socials */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Direct Email Card */}
            <div className="rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-7 transition-all hover:border-red/40 shadow-card-editorial">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red/15 border border-red/30 text-red">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-muted uppercase tracking-editorial">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${PERSONAL_CONTENT.email}`}
                      className="block text-sm sm:text-base font-semibold text-cream hover:text-red transition-colors mt-0.5"
                    >
                      {PERSONAL_CONTENT.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline/60 bg-surface-card text-muted hover:text-cream transition-colors"
                  aria-label="Copy Email Address"
                >
                  {copied ? <Check className="h-4 w-4 text-cream" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Base Location */}
            <div className="rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-7 transition-all hover:border-red/40 shadow-card-editorial">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red/15 border border-red/30 text-red">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-muted uppercase tracking-editorial">
                    Location
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-cream mt-0.5">
                    {PERSONAL_CONTENT.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Hub */}
            <div className="rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-7 shadow-card-editorial">
              <span className="text-[11px] font-mono text-muted uppercase tracking-editorial">
                Repositories & Network
              </span>
              <div className="mt-4 flex gap-3">
                <a
                  href={PERSONAL_CONTENT.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-hairline/60 bg-surface-card py-3 text-xs font-mono uppercase tracking-wider text-cream hover:border-red hover:text-red transition-all"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_CONTENT.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-hairline/60 bg-surface-card py-3 text-xs font-mono uppercase tracking-wider text-cream hover:border-red hover:text-red transition-all"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-8 lg:p-10 shadow-card-editorial">
              <h3 className="font-display text-2xl font-bold text-cream uppercase mb-6 tracking-normal">
                Transmit a Direct Inquiry
              </h3>

              <form
                action={PERSONAL_CONTENT.contact.googleFormAction}
                method="POST"
                target="hidden_iframe"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="form-name"
                    className="block text-[11px] font-mono uppercase tracking-editorial text-muted mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    name={PERSONAL_CONTENT.contact.formFields.name}
                    required
                    placeholder="e.g. Alex Henderson"
                    className="w-full rounded-xl border border-hairline/60 bg-warm-black px-4 py-3.5 text-sm text-cream placeholder-muted/60 focus:border-red focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-email"
                    className="block text-[11px] font-mono uppercase tracking-editorial text-muted mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    name={PERSONAL_CONTENT.contact.formFields.email}
                    required
                    placeholder="e.g. alex@example.com"
                    className="w-full rounded-xl border border-hairline/60 bg-warm-black px-4 py-3.5 text-sm text-cream placeholder-muted/60 focus:border-red focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-message"
                    className="block text-[11px] font-mono uppercase tracking-editorial text-muted mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="form-message"
                    name={PERSONAL_CONTENT.contact.formFields.message}
                    required
                    rows={5}
                    placeholder="Inquiry regarding machine learning, full-stack development, or project collaboration..."
                    className="w-full rounded-xl border border-hairline/60 bg-warm-black px-4 py-3.5 text-sm text-cream placeholder-muted/60 focus:border-red focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-red py-4 text-xs font-mono uppercase tracking-widest text-white shadow-sm hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? 'Transmitting Data...' : 'Dispatch Transmission'}</span>
                </button>
              </form>

              {/* Silent target iframe */}
              <iframe
                name="hidden_iframe"
                id="hidden_iframe"
                title="Form Target"
                className="hidden"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </section>
  );
};
