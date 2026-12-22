import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

export type PageView = 'home' | 'work';

interface NavbarProps {
  currentPage: PageView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWork: () => void;
  variant?: 'hero' | 'work';
}

const NAV_ITEMS = [
  { label: 'WORK', target: 'work-page' },
  { label: 'ABOUT', target: 'about' },
  { label: 'SERVICES', target: 'services' },
  { label: 'CONTACT', target: 'contact' },
];

export default function Navbar({
  currentPage,
  onNavigateHome,
  onNavigateWork,
  variant = 'hero',
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > (currentPage === 'work' ? 180 : 560));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const handleClick = (target: string) => {
    setMobileOpen(false);
    if (target === 'work-page') {
      onNavigateWork();
      return;
    }
    onNavigateHome(target);
  };

  const isWorkHeader = variant === 'work';

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-30 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 md:pt-5 flex items-center justify-between"
      >
        {/* Left spacer on desktop hero; balanced spacer on mobile so RV. centers cleanly away from left strap */}
        {!isWorkHeader ? (
          <>
            <div className="w-11 md:hidden" aria-hidden="true" />
            <div className="hidden lg:block lg:w-[240px] xl:w-[380px]" aria-hidden="true" />
          </>
        ) : null}

        {/* Coral Red Monogram Box (#e04e4e) */}
        <motion.button
          type="button"
          onClick={() => onNavigateHome('top')}
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.96 }}
          className="relative inline-flex items-center justify-center bg-[#e04e4e] w-[52px] h-[52px] md:w-[77px] md:h-[77px] shadow-[4px_4px_0px_0px_#000000] md:shadow-[6px_4px_0px_0px_#000000] select-none cursor-pointer"
        >
          <span className="font-hero-display text-white text-[36px] md:text-[60px] leading-none tracking-[0.01em] translate-x-[1px]">
            {PORTFOLIO_INFO.monogram}
          </span>
        </motion.button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = item.target === 'work-page' && currentPage === 'work';
            return (
              <motion.button
                key={item.label}
                type="button"
                onClick={() => handleClick(item.target)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + idx * 0.06, duration: 0.45 }}
                whileHover={{ y: -2 }}
                className={`font-nav-display text-[28px] lg:text-[41px] leading-none tracking-[0.02em] transition-colors relative group cursor-pointer ${
                  isWorkHeader
                    ? isActive
                      ? 'text-[#6e63ff]'
                      : 'text-black hover:text-[#6e63ff]'
                    : isActive
                      ? 'text-[#e8ff78]'
                      : 'text-white hover:text-[#e8ff78]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[3px] transition-all duration-300 ${
                    isWorkHeader ? 'bg-[#6e63ff]' : 'bg-[#e8ff78]'
                  } ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                />
              </motion.button>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          className={`md:hidden inline-flex items-center justify-center w-12 h-12 rounded-xl active:scale-95 transition ${
            isWorkHeader
              ? 'bg-black/5 border border-black/15 text-black'
              : 'bg-black/25 backdrop-blur-sm border border-white/25 text-white'
          }`}
        >
          <Menu className="w-6 h-6" />
        </button>
      </motion.header>

      {/* Floating Compact Sticky Pill Nav on Scroll */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none"
          >
            <div className="pointer-events-auto flex items-center gap-3 sm:gap-6 bg-[#17143a]/90 backdrop-blur-md text-white px-4 py-2.5 rounded-full border border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
              <button
                type="button"
                onClick={() => onNavigateHome('top')}
                className="bg-[#e04e4e] px-2.5 py-1 rounded-full font-hero-display text-lg leading-none text-white"
              >
                {PORTFOLIO_INFO.monogram}
              </button>
              <div className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-semibold tracking-wider">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.target === 'work-page' && currentPage === 'work';
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleClick(item.target)}
                      className={`transition-colors ${
                        isActive ? 'text-[#e8ff78]' : 'hover:text-[#e8ff78]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#6e63ff] flex flex-col justify-between p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHome('top');
                }}
                className="bg-[#e04e4e] w-[54px] h-[54px] shadow-[5px_4px_0px_0px_#000000] flex items-center justify-center"
              >
                <span className="font-hero-display text-[38px] leading-none">
                  {PORTFOLIO_INFO.monogram}
                </span>
              </button>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="w-12 h-12 rounded-xl bg-black/20 border border-white/25 flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + idx * 0.07 }}
                  onClick={() => handleClick(item.target)}
                  className="text-left font-hero-display text-6xl tracking-wide hover:text-[#e8ff78] transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="border-t border-white/20 pt-4 text-sm text-white/80">
              {PORTFOLIO_INFO.email}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
