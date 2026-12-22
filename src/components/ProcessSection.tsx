import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';
import LiquidWaveBg from './LiquidWaveBg';
import ScrollRevealCard from './ScrollRevealCard';

interface ProcessSectionProps {
  onStartProject: () => void;
}

export default function ProcessSection({ onStartProject }: ProcessSectionProps) {
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* Top lime backdrop behind the wave transition (matches Figma #e8ff78 -> #6e63ff wave) */}
      <div className="absolute top-0 inset-x-0 h-[120px] sm:h-[160px] bg-[#e8ff78] pointer-events-none" />

      <div className="relative w-full pt-8 sm:pt-10 pb-12 sm:pb-16">
        {/* Slow Liquid Animated Purple Wave SVG */}
        <LiquidWaveBg variant="process" />

        {/* Varen-inspired minimal architectural grid over purple wave */}
        <div className="pointer-events-none absolute inset-0 bg-varen-grid-dark opacity-50" />

        <div className="relative z-10 max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex items-center justify-center gap-2.5 mb-4"
          >
            <motion.img
              src="/assets/star-process.svg"
              alt=""
              width={23}
              height={23}
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="block shrink-0"
            />
            <span className="font-poppins text-[18px] sm:text-[22px] text-white tracking-wide uppercase">
              MY PROCESS
            </span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden mb-10 sm:mb-12 text-center">
            <motion.h2
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-nav-display text-[#f8f6ff] text-[30px] sm:text-[48px] lg:text-[62px] leading-[1.05] tracking-wide"
            >
              UNDERSTAND → PLAN → DESIGN → BUILD → LAUNCH
            </motion.h2>
          </div>

          {/* 5 Interactive Process Cards (compact horizontal rows on mobile, 5 vertical cards on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
            {PROCESS_STEPS.map((step, idx) => {
              const isHovered = hoveredStep === step.number;
              return (
                <ScrollRevealCard
                  key={step.number}
                  index={idx}
                  parallaxOffset={22}
                  tiltAngle={7}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    onMouseEnter={() => setHoveredStep(step.number)}
                    onMouseLeave={() => setHoveredStep(null)}
                    className="relative h-full rounded-[20px] sm:rounded-[24px] bg-[#4337ed]/95 backdrop-blur-sm border border-[#786AFF] p-4 sm:p-6 min-h-0 sm:min-h-[215px] flex flex-col justify-between overflow-hidden cursor-default transition-shadow duration-300 hover:shadow-[0_20px_44px_rgba(23,20,58,0.45)]"
                  >
                    <div
                      className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl transition-opacity duration-300"
                      style={{
                        backgroundColor: step.badgeColor,
                        opacity: isHovered ? 0.28 : 0.08,
                      }}
                    />

                    <div className="relative z-10 flex sm:block items-center gap-4">
                      <motion.div
                        animate={isHovered ? { rotate: [0, -8, 8, 0], scale: 1.08 } : { scale: 1 }}
                        transition={{ duration: 0.45 }}
                        style={{ backgroundColor: step.badgeColor }}
                        className="w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-full flex items-center justify-center shadow-md shrink-0 sm:mb-5"
                      >
                        <span className="font-nav-display text-[#17143a] text-[20px] sm:text-[24px] leading-none">
                          {step.number}
                        </span>
                      </motion.div>

                      <div>
                        <h3 className="font-nav-display text-white text-[26px] sm:text-[42px] leading-none mb-1 sm:mb-2.5">
                          {step.title}
                        </h3>

                        <p className="font-poppins text-[#e4e0ff] text-xs sm:text-[15px] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </ScrollRevealCard>
              );
            })}
          </div>

          {/* Bottom "Start a Project" Lime CTA Pill */}
          <div className="mt-10 sm:mt-12 flex justify-center">
            <motion.button
              type="button"
              onClick={onStartProject}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-[#B7FF00] text-[#17143a] font-poppins font-bold text-sm sm:text-[15px] shadow-[0_12px_28px_rgba(0,0,0,0.22)] hover:shadow-[5px_5px_0px_#17143a] transition-shadow group cursor-pointer"
            >
              <span>Start a Project</span>
              <span className="w-9 h-9 rounded-full bg-[#17143a] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowRight className="w-4 h-4 -rotate-45" />
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
