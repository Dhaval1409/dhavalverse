import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { submitInquiryToFirestore, type SavedInquiryRecord } from '../services/portfolioService';

type InquiryTrack = SavedInquiryRecord['track'];

interface SubmittedConfirmation {
  name: string;
  email: string;
  track: InquiryTrack;
  message: string;
}

const TRACKS: InquiryTrack[] = [
  'Functional Engineering',
  'UI/UX Design',
  'Fun Visuals',
  'Software Developer Role',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<InquiryTrack>('Functional Engineering');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<SubmittedConfirmation | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError('Please fill in your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (cleanMessage.length < 5) {
      setError('Please write at least a brief message (5+ characters).');
      return;
    }

    setSubmitting(true);
    try {
      await submitInquiryToFirestore({
        name: cleanName,
        email: cleanEmail,
        track,
        message: cleanMessage,
      });

      setSubmittedInquiry({
        name: cleanName,
        email: cleanEmail,
        track,
        message: cleanMessage,
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Could not save your inquiry right now. You can also reach me directly by email.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildMailtoHref = (inquiry: SubmittedConfirmation) => {
    const subject = encodeURIComponent(`[Portfolio · ${inquiry.track}] Inquiry from ${inquiry.name}`);
    const body = encodeURIComponent(
      `Hi Dhaval,\n\n${inquiry.message}\n\nBest,\n${inquiry.name}\n${inquiry.email}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-[#FAF9F6] py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#2348D6] uppercase">Contact Me</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141824] text-balance sm:text-4xl md:text-5xl">
              Let&apos;s Build Something Bold Together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52586A] md:text-base">
              Available for entry-level Software Developer roles, Next.js and Node.js builds, UI/UX collaborations,
              and creative interactive experiments.
            </p>

            <div className="mt-7 space-y-5 border-t border-[#E6E8F0] pt-7 sm:mt-8 sm:pt-8">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2348D6]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#646B7E]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="break-all text-sm font-semibold text-[#141824] transition-colors hover:text-[#2348D6]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFE9] bg-white px-3 py-1.5 text-xs font-medium text-[#141824] transition-colors hover:border-[#2348D6] whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#2348D6]" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2348D6]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#646B7E]">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="font-mono text-sm font-semibold text-[#141824] tabular-nums transition-colors hover:text-[#2348D6]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2348D6]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#646B7E]">Location</p>
                  <p className="text-sm font-semibold text-[#141824]">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E6E8F0] pt-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDFE9] bg-white px-4 py-2 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6]"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5 text-[#2348D6]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDFE9] bg-white px-4 py-2 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6]"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 text-[#2348D6]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="studio-card rounded-2xl p-5 sm:rounded-3xl sm:p-6 md:p-8">
              {submittedInquiry ? (
                <div className="py-6">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#059669]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Message Sent to Dhaval</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold text-[#141824]">
                    Thanks, {submittedInquiry.name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52586A]">
                    Your <span className="font-semibold text-[#141824]">{submittedInquiry.track}</span> note is saved
                    for Dhaval&apos;s review. You can also open your email app with this message pre-filled.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(submittedInquiry)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#2348D6] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Send via Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedInquiry(null)}
                      className="rounded-full border border-[#DCDFE9] bg-white px-4 py-2.5 text-xs font-medium text-[#141824] transition-colors hover:border-[#2348D6]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#434959]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Sharma"
                        className="mt-2 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-4 py-3 text-sm text-[#141824] placeholder:text-[#8E95A8] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#434959]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-2 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-4 py-3 text-sm text-[#141824] placeholder:text-[#8E95A8] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#434959]">Focus Area</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {TRACKS.map((item) => {
                        const active = track === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTrack(item)}
                            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? 'border-[#2348D6] bg-[#2348D6] text-white'
                                : 'border-[#DCDFE9] bg-[#FAF9F6] text-[#52586A] hover:border-[#2348D6] hover:text-[#141824]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#434959]">
                      Project or Opportunity Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, product architecture, or design idea..."
                      className="mt-2 w-full rounded-xl border border-[#DCDFE9] bg-[#FAF9F6] px-4 py-3 text-sm text-[#141824] placeholder:text-[#8E95A8] focus:border-[#2348D6] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-[#B91C1C]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                    <p className="text-xs text-[#646B7E]">
                      Direct replies to <span className="font-medium text-[#141824] break-all">{PROFILE.email}</span>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2348D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B39B0] disabled:opacity-60 whitespace-nowrap shrink-0"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
