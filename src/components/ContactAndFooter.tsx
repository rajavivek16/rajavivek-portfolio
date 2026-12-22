import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Send } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import LiquidWaveBg from './LiquidWaveBg';

interface ContactAndFooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWork: () => void;
  onOpenContact: () => void;
}

export default function ContactAndFooter({
  onNavigateHome,
  onNavigateWork,
  onOpenContact,
}: ContactAndFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_INFO.email}`;
    }
  };

  return (
    <div id="contact" className="w-full bg-white overflow-hidden">
      {/* LIQUID WAVE CTA SECTION */}
      <section className="relative w-full pt-10 sm:pt-16 pb-10 sm:pb-16">
        <div className="relative w-full min-h-[500px] sm:min-h-[640px] lg:min-h-[704px] flex items-center justify-center">
          {/* Slow Liquid Animated Purple Wave SVG */}
          <LiquidWaveBg variant="cta" />

          <div className="pointer-events-none absolute inset-0 bg-varen-grid-dark opacity-40" />

          <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-nav-display text-white text-[48px] sm:text-[90px] md:text-[118px] lg:text-[143px] leading-[0.94] tracking-tight"
            >
              <span className="block">HAVE A GOOD IDEA ?</span>
              <span className="block">LETS MAKE IT HAPPEN</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="font-poppins text-white/95 text-base sm:text-2xl lg:text-[33px] mt-5 sm:mt-7"
            >
              Let&apos;s create something worth remembering.
            </motion.p>

            {/* Lime CTA Pills (#e8ff78) — stacked full-width on narrow phones */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-[340px] sm:max-w-none"
            >
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-[#e8ff78] text-black px-5 sm:px-7 py-2.5 sm:py-3 shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:shadow-[5px_5px_0px_#000] transition-shadow cursor-pointer"
              >
                <span className="font-nav-display text-[20px] sm:text-[30px] leading-none tracking-[0.02em]">
                  {PORTFOLIO_INFO.email}
                </span>
                {copied ? (
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
                ) : (
                  <Copy className="w-4 h-4 sm:w-5 sm:h-5 text-black/75" />
                )}
              </motion.button>

              <motion.a
                href={PORTFOLIO_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-[#e8ff78] text-black px-5 sm:px-6 py-2.5 sm:py-3 shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:shadow-[5px_5px_0px_#000] transition-shadow group"
              >
                <span className="font-nav-display text-[20px] sm:text-[30px] leading-none tracking-[0.02em]">
                  LINKED IN
                </span>
                <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 -rotate-[44.56deg] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <img
                    src="/assets/arrow-icon.png"
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </span>
              </motion.a>

              <motion.button
                type="button"
                onClick={onOpenContact}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-black text-[#e8ff78] px-5 sm:px-7 py-2.5 sm:py-3 shadow-[0_10px_24px_rgba(0,0,0,0.22)] hover:shadow-[5px_5px_0px_#e8ff78] border border-white/15 transition-shadow cursor-pointer"
              >
                <span className="font-nav-display text-[20px] sm:text-[30px] leading-none tracking-[0.02em]">
                  CONTACT ME
                </span>
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </motion.div>

            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-4 px-4 py-1.5 rounded-full bg-black text-[#e8ff78] text-xs font-semibold tracking-wide shadow-lg"
                >
                  Email copied to clipboard!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-6 sm:pt-10 pb-14 sm:pb-20">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 items-start">
          <div className="col-span-2 md:col-span-7">
            <h3 className="font-footer-brand text-[#001a4b] text-[56px] sm:text-[78px] lg:text-[90px] leading-[0.9] tracking-[0.01em]">
              {PORTFOLIO_INFO.name}
            </h3>
            <p className="font-poppins font-medium text-black text-base sm:text-[19.8px] leading-snug tracking-[-0.02em] max-w-[482px] mt-4">
              {PORTFOLIO_INFO.footerTagline}
            </p>
            <a
              href={`mailto:${PORTFOLIO_INFO.email}`}
              className="inline-block font-email-display text-black text-xl sm:text-[30px] lg:text-[34px] mt-7 hover:text-[#6e63ff] transition-colors break-all"
            >
              {PORTFOLIO_INFO.email}
            </a>
          </div>

          <div className="col-span-1 md:col-span-2 md:col-start-9">
            <h4 className="font-poppins font-bold text-black text-lg sm:text-[20px] tracking-[-0.03em] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 font-poppins text-sm sm:text-base text-neutral-700">
              <li>
                <button
                  type="button"
                  onClick={onNavigateWork}
                  className="hover:text-[#6e63ff] transition-colors cursor-pointer"
                >
                  Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('about')}
                  className="hover:text-[#6e63ff] transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('services')}
                  className="hover:text-[#6e63ff] transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="hover:text-[#6e63ff] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-poppins font-bold text-black text-lg sm:text-[20px] tracking-[-0.03em] mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 font-poppins text-sm sm:text-base text-neutral-700">
              <li>
                <a
                  href={`mailto:${PORTFOLIO_INFO.email}`}
                  className="hover:text-[#6e63ff] transition-colors"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#6e63ff] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-[#6e63ff] transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="hover:text-[#6e63ff] transition-colors cursor-pointer"
                >
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <img src="/assets/footer-line.svg" alt="" className="w-full h-auto block" />
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500 font-poppins">
          <p>© {new Date().getFullYear()} Raja Vivek. All rights reserved.</p>
          <p>Designed &amp; Built with passion.</p>
        </div>
      </footer>
    </div>
  );
}
