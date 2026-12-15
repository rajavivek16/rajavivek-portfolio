import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, CheckCircle2, ExternalLink } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Landing Page Design',
  'UI/UX Design',
  'Web Development',
  'Graphic Design & Branding',
  'Creative Direction',
  'Full Portfolio / Product Build',
];

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${service} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService Required: ${service}\n\nMessage:\n${message}`
    );
    return `mailto:${PORTFOLIO_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildGmailHref = () => {
    const su = encodeURIComponent(`[Portfolio Inquiry] ${service} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService Required: ${service}\n\nMessage:\n${message}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PORTFOLIO_INFO.email)}&su=${su}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    window.location.href = buildMailtoHref();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[520px] bg-white rounded-[24px] p-6 sm:p-8 shadow-2xl border border-black/10"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-neutral-200">
              <div>
                <p className="font-poppins text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-400">
                  START A CONVERSATION
                </p>
                <h3 className="font-poppins font-bold text-xl sm:text-2xl text-black tracking-tight mt-1">
                  LET&apos;S BUILD SOMETHING
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close inquiry modal"
                onClick={handleClose}
                className="w-9 h-9 rounded-full border border-neutral-300 text-neutral-600 hover:text-black hover:border-black flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#e8ff78] border border-black flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-black" />
                </div>
                <h4 className="font-poppins font-bold text-xl text-black mb-2">
                  Inquiry Prepared!
                </h4>
                <p className="font-poppins text-sm text-neutral-600 max-w-sm mx-auto mb-6">
                  Your email client should open with your message to{' '}
                  <span className="font-semibold text-black">{PORTFOLIO_INFO.email}</span>. You can also send directly via Gmail below.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildGmailHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black text-white font-poppins font-semibold text-xs tracking-wider uppercase hover:bg-[#6e63ff] transition-colors"
                  >
                    <span>Open in Gmail</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-5 py-2.5 rounded-xl border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-poppins text-[11px] font-bold tracking-[0.08em] uppercase text-neutral-700 mb-1.5"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-neutral-300 px-4 py-3 font-poppins text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-[#6e63ff] focus:ring-2 focus:ring-[#6e63ff]/20 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block font-poppins text-[11px] font-bold tracking-[0.08em] uppercase text-neutral-700 mb-1.5"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@company.com"
                    className="w-full rounded-xl border border-neutral-300 px-4 py-3 font-poppins text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-[#6e63ff] focus:ring-2 focus:ring-[#6e63ff]/20 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block font-poppins text-[11px] font-bold tracking-[0.08em] uppercase text-neutral-700 mb-1.5"
                  >
                    SERVICE REQUIRED
                  </label>
                  <div className="relative">
                    <select
                      id="inquiry-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-neutral-300 bg-white px-4 py-3 pr-10 font-poppins text-sm text-black focus:outline-none focus:border-[#6e63ff] focus:ring-2 focus:ring-[#6e63ff]/20 transition cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block font-poppins text-[11px] font-bold tracking-[0.08em] uppercase text-neutral-700 mb-1.5"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="inquiry-message"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, goals, and timeline..."
                    className="w-full rounded-xl border border-neutral-300 px-4 py-3 font-poppins text-sm text-black placeholder:text-neutral-400 focus:outline-none focus:border-[#6e63ff] focus:ring-2 focus:ring-[#6e63ff]/20 transition resize-y"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full rounded-xl bg-black text-white font-poppins font-bold text-xs tracking-[0.12em] uppercase py-3.5 hover:bg-[#6e63ff] transition-colors cursor-pointer mt-2"
                >
                  SEND MESSAGE
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
