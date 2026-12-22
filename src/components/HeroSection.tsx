import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import Navbar, { PageView } from './Navbar';

interface HeroSectionProps {
  currentPage: PageView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWork: () => void;
}

export default function HeroSection({
  currentPage,
  onNavigateHome,
  onNavigateWork,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 45 });

  // Subtle lively pointer parallax for Hero headline
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const ribbonLeftY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const accentRightY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setMousePos({ x: nx * 100, y: ny * 100 });
    pointerX.set((nx - 0.5) * 14);
    pointerY.set((ny - 0.5) * 10);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[88svh] sm:min-h-[760px] lg:min-h-[810px] bg-[#6e63ff] overflow-hidden flex flex-col justify-between"
    >
      {/* Varen-inspired minimal architectural grid + subtle mouse spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-varen-grid-dark opacity-70" />
      <div className="pointer-events-none absolute inset-0 varen-noise" />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${mousePos.x}% ${mousePos.y}%, rgba(232, 255, 120, 0.16), transparent 60%)`,
        }}
      />

      {/* TOP-LEFT DIAGONAL STRAPS + PORTFOLIO TEXT (scaled cleanly from mobile to desktop) */}
      <motion.div
        style={{ y: ribbonLeftY }}
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none absolute left-0 top-0 z-10 origin-top-left scale-[0.42] sm:scale-[0.74] lg:scale-100"
      >
        {/* Pink dashed diagonal ribbon */}
        <div className="absolute -left-[238px] -top-[240px] w-[612.607px] h-[877.03px] flex items-center justify-center">
          <div className="flex-none rotate-[9.73deg]">
            <img
              src="/assets/hero-ribbon-left.svg"
              alt=""
              width={483.191}
              height={807.969}
              fetchPriority="high"
              className="block max-w-none"
            />
          </div>
        </div>

        {/* White diagonal strap + dashed borders */}
        <div className="absolute -left-[260px] -top-[94px] w-[847.328px] h-[385.064px] flex items-center justify-center">
          <div className="flex-none -rotate-[22.24deg]">
            <div className="bg-[#f5f5f5] h-[50px] w-[895px]" />
          </div>
        </div>

        <div className="absolute -left-[70px] -top-[78px] w-[613.14px] h-[250.717px] flex items-center justify-center">
          <div className="flex-none -rotate-[22.24deg]">
            <img src="/assets/hero-line.svg" alt="" width={662.42} height={3} className="block max-w-none" />
          </div>
        </div>

        <div className="absolute -left-[65px] -top-[35px] w-[613.14px] h-[250.717px] flex items-center justify-center">
          <div className="flex-none -rotate-[22.24deg]">
            <img src="/assets/hero-line.svg" alt="" width={662.42} height={3} className="block max-w-none" />
          </div>
        </div>

        {/* User's PORTFOLIO strap text PNG aligned on the white diagonal ribbon */}
        <img
          src="/assets/portfolio-strap-text.png"
          alt="PORTFOLIO"
          width={238}
          height={117}
          fetchPriority="high"
          className="absolute left-[76px] top-[30px] w-[230px] h-auto max-w-none pointer-events-none"
        />
      </motion.div>

      {/* TOP-RIGHT LIME GREEN STRAP TUCKED CLEANLY INTO THE CORNER */}
      <motion.div
        style={{ y: accentRightY }}
        initial={{ x: 90, y: -40, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none absolute right-0 top-0 z-10 origin-top-right scale-[0.45] sm:scale-[0.74] lg:scale-100"
      >
        <div className="absolute -right-[430px] -top-[215px] w-[746.457px] h-[727.014px] flex items-center justify-center">
          <div className="flex-none rotate-[6.24deg]">
            <img
              src="/assets/hero-accent-right.svg"
              alt=""
              width={679.083}
              height={657.124}
              fetchPriority="high"
              className="block max-w-none"
            />
          </div>
        </div>
      </motion.div>

      {/* Top Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigateHome={onNavigateHome}
        onNavigateWork={onNavigateWork}
        variant="hero"
      />

      {/* Center Hero Content */}
      <motion.div
        style={{ y: titleY, opacity: opacityFade }}
        className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 sm:px-8 pt-8 pb-10 sm:pt-10 sm:pb-14 text-center max-w-[1440px] mx-auto w-full"
      >
        <div className="overflow-hidden mb-5 sm:mb-6">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-poppins font-semibold text-white text-[10px] sm:text-sm md:text-[20px] tracking-[0.12em] sm:tracking-[0.18em] px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm sm:bg-transparent sm:border-0 sm:p-0 sm:backdrop-blur-none"
          >
            {PORTFOLIO_INFO.roles}
          </motion.p>
        </div>

        {/* Giant 3D Layered Display Name (self-hosted Druk Cond Trial Super Italic) */}
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          initial={{ opacity: 0, scale: 0.92, y: 36 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.015 }}
          className="relative inline-block select-none my-2 sm:my-0"
        >
          <h1
            aria-hidden="true"
            className="font-hero-display text-black text-[27vw] sm:text-[210px] md:text-[260px] lg:text-[340px] xl:text-[399px] leading-[0.86] translate-x-[4px] sm:translate-x-[8px] translate-y-[2px] whitespace-nowrap"
          >
            {PORTFOLIO_INFO.name}
          </h1>
          <h1 className="font-hero-display text-[#e8ff78] text-[27vw] sm:text-[210px] md:text-[260px] lg:text-[340px] xl:text-[399px] leading-[0.86] absolute inset-0 whitespace-nowrap">
            {PORTFOLIO_INFO.name}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          className="font-poppins font-normal text-white/95 text-sm sm:text-lg md:text-[24px] leading-relaxed max-w-[1109px] mt-5 sm:mt-8 px-2"
        >
          {PORTFOLIO_INFO.heroTagline}
        </motion.p>

        {/* Mobile Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="sm:hidden mt-6 flex items-center justify-center gap-3 w-full max-w-[320px]"
        >
          <button
            type="button"
            onClick={onNavigateWork}
            className="flex-1 py-2.5 px-4 rounded-full bg-[#e8ff78] text-black font-poppins font-bold text-xs tracking-wider uppercase shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition"
          >
            View Work
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('contact')}
            className="flex-1 py-2.5 px-4 rounded-full bg-black/25 border border-white/30 text-white font-poppins font-semibold text-xs tracking-wider uppercase backdrop-blur-sm active:translate-y-0.5 transition"
          >
            Contact Me
          </button>
        </motion.div>

        <motion.button
          type="button"
          onClick={() => onNavigateHome('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          aria-label="Scroll to About section"
          className="mt-7 sm:mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-white/80 hover:text-[#e8ff78] transition-colors group cursor-pointer"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-[#e8ff78]" />
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Crisp 15px Bottom White Divider */}
      <div className="relative z-20 w-full h-[15px] bg-white" />
    </section>
  );
}
