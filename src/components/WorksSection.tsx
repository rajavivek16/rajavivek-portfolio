import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import {
  GRAPHIC_CAROUSEL_ITEMS,
  UIUX_WORKS_ROW_1,
  UIUX_WORKS_ROW_2,
  FEATURED_PROJECTS,
  GraphicWorkItem,
  UiUxWorkItem,
} from '../data/portfolioData';
import { SelectedProject } from './ProjectModal';
import ScrollRevealCard from './ScrollRevealCard';

export type WorkTab = 'all' | 'graphic' | 'uiux' | 'projects';

interface WorksSectionProps {
  onSelectProject: (project: SelectedProject) => void;
  onOpenWorkPage: (tab: WorkTab) => void;
}

export default function WorksSection({
  onSelectProject,
  onOpenWorkPage,
}: WorksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(3);
  const [isMobile, setIsMobile] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: carouselScroll } = useScroll({
    target: carouselRef,
    offset: ['start end', 'end start'],
  });
  const carouselY = useTransform(carouselScroll, [0, 0.5, 1], [32, 0, -24]);
  const carouselScale = useTransform(carouselScroll, [0, 0.4, 0.85], [0.95, 1, 0.98]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const total = GRAPHIC_CAROUSEL_ITEMS.length;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  return (
    <section
      id="work"
      className="relative w-full bg-white bg-varen-grid-light overflow-hidden pt-14 sm:pt-20 pb-16 sm:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 varen-noise" />

      {/* GRAPHIC DESIGN HEADER */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-20">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="flex items-center gap-2.5 mb-4"
        >
          <img src="/assets/star-eyebrow.svg" alt="" width={23} height={23} className="block shrink-0" />
          <span className="font-poppins text-[18px] sm:text-[22px] text-black tracking-wide uppercase">
            MY WORKS
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14"
        >
          <div className="flex items-stretch gap-3 sm:gap-4">
            <div className="w-[7px] sm:w-[9px] rounded-[43px] bg-[#db5eb6] shrink-0" />
            <div>
              <h2 className="font-nav-display text-[#6e63ff] text-[40px] sm:text-[56px] lg:text-[64px] leading-none">
                GRAPHIC DESIGN...
              </h2>
              <p className="font-poppins text-black text-xs sm:text-base lg:text-[22px] tracking-wide mt-2">
                DESIGN - POSTERS - BANNERS - LOGOS - BRAND KIT’S
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            onClick={() => onOpenWorkPage('graphic')}
            whileHover={{ scale: 1.04, x: 2 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e8ff78] border border-black text-black font-poppins font-semibold text-xs sm:text-sm hover:shadow-[4px_4px_0px_#000] transition-shadow cursor-pointer"
          >
            <span>Explore All 25 Works</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>

      {/* GRAPHIC DESIGN 3D COVERFLOW CAROUSEL */}
      <motion.div
        ref={carouselRef}
        style={{ y: carouselY, scale: carouselScale }}
        className="relative z-10 w-full py-4 sm:py-6 select-none will-change-transform"
      >
        <motion.div
          onPanEnd={(_e, info) => {
            if (info.offset.x < -45) handleNext();
            else if (info.offset.x > 45) handlePrev();
          }}
          className="relative w-full h-[305px] sm:h-[430px] md:h-[460px] flex items-center justify-center touch-pan-y"
        >
          {GRAPHIC_CAROUSEL_ITEMS.map((item: GraphicWorkItem, idx: number) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);

            const scale =
              absOffset === 0 ? 1 : absOffset === 1 ? 0.8 : absOffset === 2 ? 0.64 : 0.51;
            const stepX = isMobile ? 148 : 272;
            const translateX =
              offset === 0
                ? 0
                : Math.sign(offset) *
                  (absOffset === 1
                    ? stepX * 1.12
                    : absOffset === 2
                      ? stepX * 2.04
                      : stepX * 2.77);

            const zIndex = 40 - absOffset * 10;
            const opacity = absOffset > 3 ? 0 : 1;

            return (
              <motion.div
                key={item.id}
                animate={{
                  x: translateX,
                  scale,
                  opacity,
                  zIndex,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 26,
                }}
                whileHover={
                  absOffset === 0
                    ? { y: -6, transition: { duration: 0.25 } }
                    : { scale: scale * 1.04 }
                }
                onClick={() => {
                  if (absOffset === 0) {
                    onSelectProject({ type: 'graphic', item });
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                data-cursor={absOffset === 0 ? 'view' : undefined}
                className={`absolute w-[220px] h-[278px] sm:w-[300px] sm:h-[380px] md:w-[330px] md:h-[418px] cursor-pointer overflow-hidden group bg-[#18181b] transition-shadow duration-300 ${
                  absOffset === 0
                    ? 'shadow-[0_26px_60px_rgba(110,99,255,0.28)] ring-2 ring-[#6e63ff]/40'
                    : 'shadow-[0_12px_28px_rgba(0,0,0,0.12)] brightness-[0.82]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent flex flex-col justify-end p-5 transition-opacity duration-300 ${
                    absOffset === 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-90'
                  }`}
                >
                  <span className="self-start text-[10px] sm:text-xs font-semibold tracking-widest px-2.5 py-1 rounded-full bg-[#e8ff78] text-black mb-2">
                    {item.category}
                  </span>
                  <div className="flex items-end justify-between gap-2">
                    <p className="font-nav-display text-2xl sm:text-3xl text-white leading-none">
                      {item.title}
                    </p>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Carousel Controls */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous graphic work"
            onClick={handlePrev}
            className="w-11 h-11 rounded-full border border-black/15 bg-white hover:bg-[#e8ff78] hover:border-black flex items-center justify-center transition-all shadow-sm active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 text-black" />
          </button>

          <div className="flex items-center gap-2">
            {GRAPHIC_CAROUSEL_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Select ${item.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#6e63ff]'
                    : 'w-2.5 bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next graphic work"
            onClick={handleNext}
            className="w-11 h-11 rounded-full border border-black/15 bg-white hover:bg-[#e8ff78] hover:border-black flex items-center justify-center transition-all shadow-sm active:scale-95"
          >
            <ChevronRight className="w-5 h-5 text-black" />
          </button>
        </div>
      </motion.div>

      {/* UI-UX SECTION HEADER */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-20 mt-20 sm:mt-28 mb-10 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="flex items-stretch gap-3 sm:gap-4">
            <div className="w-[8px] sm:w-[11px] rounded-[53px] bg-[#db5eb6] shrink-0" />
            <div>
              <h2 className="font-nav-display text-[#6e63ff] text-[46px] sm:text-[64px] lg:text-[79px] leading-none">
                UI-UX
              </h2>
              <p className="font-poppins text-black text-xs sm:text-lg lg:text-[26px] tracking-wide mt-2">
                WEB DESIGNS - MINIMAL - PROFESSIONAL - INTERFACES - USER EXPERIENCE
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            onClick={() => onOpenWorkPage('uiux')}
            whileHover={{ scale: 1.04, x: 2 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6e63ff] text-white font-poppins font-semibold text-xs sm:text-sm hover:shadow-[4px_4px_0px_#17143a] transition-shadow cursor-pointer"
          >
            <span>Explore UI-UX Gallery</span>
            <ArrowUpRight className="w-4 h-4 text-[#e8ff78]" />
          </motion.button>
        </motion.div>
      </div>

      {/* UI-UX DUAL STAGGERED INFINITE MARQUEE SHOWCASE */}
      <div className="relative z-10 marquee-group space-y-5 sm:space-y-7 pb-6">
        <div className="overflow-hidden">
          <div className="flex w-max gap-5 sm:gap-6 animate-marquee-left">
            {[...UIUX_WORKS_ROW_1, ...UIUX_WORKS_ROW_1].map((item, idx) => (
              <UiUxCard
                key={`${item.id}-${idx}`}
                item={item}
                onClick={() => onSelectProject({ type: 'uiux', item })}
              />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="flex w-max gap-5 sm:gap-6 animate-marquee-right">
            {[...UIUX_WORKS_ROW_2, ...UIUX_WORKS_ROW_2].map((item, idx) => (
              <UiUxCard
                key={`${item.id}-${idx}`}
                item={item}
                onClick={() => onSelectProject({ type: 'uiux', item })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* NEW PROJECTS 2x2 SECTION FROM UPDATED FIGMA */}
      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 mt-20 sm:mt-28">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="flex items-center justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="flex items-center gap-2.5">
            <img src="/assets/star-eyebrow.svg" alt="" width={23} height={23} className="block shrink-0" />
            <span className="font-poppins text-[18px] sm:text-[22px] text-black tracking-wide uppercase">
              PROJECTS
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenWorkPage('all')}
            className="text-xs sm:text-sm font-semibold text-[#6e63ff] hover:underline inline-flex items-center gap-1"
          >
            <span>Open Full Work Page</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-[880px] mx-auto">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ScrollRevealCard
              key={project.id}
              index={idx}
              parallaxOffset={28}
              tiltAngle={6}
            >
              <motion.button
                type="button"
                data-cursor="view"
                onClick={() => onSelectProject({ type: 'project', item: project })}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                style={{ backgroundColor: project.cardBg }}
                className="w-full h-full rounded-[25px] p-4 sm:p-5 text-left flex flex-col justify-between group cursor-pointer shadow-[0_12px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.16)] transition-shadow"
              >
                {/* Top Row: Number + Circular White Arrow */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <span
                    style={{ color: project.numberColor }}
                    className="font-nav-display text-[32px] sm:text-[36px] leading-none"
                  >
                    {project.number}
                  </span>
                  <span className="w-[42px] h-[42px] rounded-full bg-white text-black flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>

                {/* Inner White Rounded Preview Frame */}
                <div className="w-full aspect-[382/223] rounded-[15px] bg-white overflow-hidden mb-3.5 shadow-inner">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Bottom Title & Tech Subtitle */}
                <div className="px-1">
                  <h3
                    style={{ color: project.titleColor }}
                    className="font-nav-display text-[28px] sm:text-[36px] lg:text-[40px] leading-none"
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{ color: project.subtitleColor }}
                    className="font-poppins text-[10px] sm:text-[11px] font-medium tracking-wider uppercase mt-1"
                  >
                    {project.subtitle}
                  </p>
                </div>
              </motion.button>
            </ScrollRevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function UiUxCard({ item, onClick }: { item: UiUxWorkItem; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      data-cursor="view"
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="relative w-[250px] h-[164px] sm:w-[355px] sm:h-[232px] lg:w-[409px] lg:h-[266px] bg-[#141418] shrink-0 overflow-hidden text-left group cursor-pointer shadow-sm hover:shadow-[0_18px_36px_rgba(110,99,255,0.24)] transition-shadow rounded-xl border border-black/10"
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 p-3.5 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#e8ff78] text-[9px] sm:text-xs font-semibold text-black">
            {item.category}
          </span>
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#6e63ff] text-white flex items-center justify-center">
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
        </div>

        <div>
          <h3 className="font-nav-display text-xl sm:text-3xl text-white leading-none">
            {item.title}
          </h3>
          <div className="hidden sm:flex flex-wrap gap-1.5 mt-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] sm:text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.button>
  );
}
