import { motion } from 'framer-motion';
import { PORTFOLIO_INFO, SKILL_CATEGORIES } from '../data/portfolioData';
import ScrollRevealCard from './ScrollRevealCard';

export default function AboutAndSkillsSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#e8ff78] overflow-hidden pt-12 sm:pt-20 pb-16 sm:pb-28"
    >
      {/* Subtle Varen-inspired minimal dot matrix & noise overlay */}
      <div className="pointer-events-none absolute inset-0 bg-varen-dots-lime opacity-60" />
      <div className="pointer-events-none absolute inset-0 varen-noise" />

      {/* Top center inverted white triangle pointer from Hero divider */}
      <div className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-0 z-10 flex justify-center">
        <div className="rotate-180">
          <img
            src="/assets/divider-triangle.svg"
            alt=""
            width={64.0859}
            height={36.75}
            className="block max-w-none"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ABOUT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Masked Portrait + Starburst Sticker */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[250px] sm:max-w-[362px]">
              {/* Subtle animated ambient halo behind arch */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.22, 0.36, 0.22] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-3 rounded-t-full bg-[#6e63ff]/25 blur-2xl"
              />

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="relative w-full aspect-[362/433] overflow-hidden drop-shadow-[0_18px_36px_rgba(0,0,0,0.16)]"
                style={{
                  WebkitMaskImage: 'url(/assets/portrait-mask.svg)',
                  maskImage: 'url(/assets/portrait-mask.svg)',
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                }}
              >
                <img
                  src="/assets/portrait-main.jpg"
                  alt="Raja Vivek portrait"
                  decoding="async"
                  className="absolute max-w-none object-cover pointer-events-none"
                  style={{
                    left: '-40.6%',
                    top: '-47.8%',
                    width: '172.79%',
                    height: '256.58%',
                  }}
                />
                <div
                  className="absolute overflow-hidden pointer-events-none"
                  style={{
                    left: '-14.67%',
                    top: '-0.85%',
                    width: '123.99%',
                    height: '18.54%',
                  }}
                >
                  <img
                    src="/assets/portrait-overlay.png"
                    alt=""
                    decoding="async"
                    className="absolute max-w-none"
                    style={{
                      height: '1384.39%',
                      left: '-21.1%',
                      top: '-255.17%',
                      width: '139.42%',
                    }}
                  />
                </div>
              </motion.div>

              {/* Rotating Starburst Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -35 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.2 }}
                whileHover={{ scale: 1.12, rotate: 10 }}
                className="absolute -top-2 -right-2 sm:top-2 sm:-right-7 w-[80px] h-[80px] sm:w-[107px] sm:h-[107px] flex items-center justify-center select-none cursor-default drop-shadow-[0_6px_14px_rgba(0,0,0,0.12)]"
              >
                <motion.img
                  src="/assets/starburst-badge.svg"
                  alt=""
                  width={106.414}
                  height={105.831}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
                  className="block w-full h-full"
                />
                <span className="absolute font-hero-display text-[#3b3b3b] text-[22px] sm:text-[32px] leading-none whitespace-nowrap">
                  {PORTFOLIO_INFO.about.badge}
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: About Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2.5 mb-4"
            >
              <motion.img
                src="/assets/star-eyebrow.svg"
                alt=""
                width={23}
                height={23}
                whileHover={{ rotate: 90 }}
                transition={{ type: 'spring', stiffness: 250 }}
                className="block shrink-0"
              />
              <span className="font-poppins text-[18px] sm:text-[22px] text-black tracking-wide uppercase">
                {PORTFOLIO_INFO.about.eyebrow}
              </span>
            </motion.div>

            {/* Exact Figma PNG Sub-Heading: "Curious by nature. Creative by design." */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 w-full max-w-[820px]"
            >
              <h2 className="sr-only">{PORTFOLIO_INFO.about.headline}</h2>
              <img
                src="/assets/curious-heading.png"
                alt={PORTFOLIO_INFO.about.headline}
                width={1024}
                height={106}
                decoding="async"
                className="w-full h-auto block select-none"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-poppins italic font-light text-black text-base sm:text-xl md:text-[23px] leading-relaxed max-w-[793px] mb-7"
            >
              <span className="font-normal">{PORTFOLIO_INFO.about.bioLead}</span>{' '}
              {PORTFOLIO_INFO.about.bioBody}
            </motion.p>

            <ul className="space-y-2.5">
              {PORTFOLIO_INFO.about.highlights.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.16 + idx * 0.08 }}
                  className="flex items-start gap-3 font-poppins text-black text-sm sm:text-lg md:text-[21px] leading-snug group"
                >
                  <span className="mt-2 w-[9px] h-[9px] bg-[#6e63ff] shrink-0 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* SERVICES / WHAT I DO */}
        <div id="services" className="mt-20 sm:mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="flex items-center gap-2.5"
            >
              <img src="/assets/star-services.svg" alt="" width={23} height={23} className="block shrink-0" />
              <span className="font-poppins text-[18px] sm:text-[22px] text-black tracking-wide uppercase">
                SERVICES
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="relative inline-block self-center sm:mx-auto"
            >
              <h3
                aria-hidden="true"
                className="font-nav-display text-[#e8ff78] text-[44px] sm:text-[64px] leading-none translate-x-[3px]"
              >
                WHAT I DO
              </h3>
              <h3 className="font-nav-display text-[#6e63ff] text-[44px] sm:text-[64px] leading-none absolute inset-0">
                WHAT I DO
              </h3>
            </motion.div>

            <div className="hidden sm:block w-[110px]" aria-hidden="true" />
          </div>

          <div className="relative rounded-[28px] bg-[#e8ff78] p-4 sm:p-7 lg:p-9 overflow-hidden border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
            <div className="pointer-events-none select-none absolute -top-16 -right-12 opacity-90">
              <img
                src="/assets/skills-vector-top.svg"
                alt=""
                width={292.213}
                height={292.213}
                className="block max-w-none"
              />
            </div>
            <div className="pointer-events-none select-none absolute -bottom-16 -left-14 opacity-90">
              <img
                src="/assets/skills-vector-bottom.svg"
                alt=""
                width={292.213}
                height={292.213}
                className="block max-w-none"
              />
            </div>

            <div className="relative z-10 flex flex-col gap-4 sm:gap-5">
              {SKILL_CATEGORIES.map((category, index) => (
                <ScrollRevealCard
                  key={category.id}
                  index={index}
                  parallaxOffset={16}
                  tiltAngle={5}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4, scale: 1.008 }}
                    style={{ background: category.background }}
                    className="rounded-[18px] sm:rounded-[24px] p-4 sm:px-8 sm:py-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)]"
                  >
                    <h4
                      style={{ color: category.textColor }}
                      className="font-poppins font-semibold text-lg sm:text-2xl lg:text-[29px] tracking-[0.05em] mb-3 sm:mb-4"
                    >
                      {category.title}
                    </h4>

                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {category.pills.map((pill) => (
                        <motion.span
                          key={pill}
                          whileHover={{ scale: 1.07, y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          style={{
                            backgroundColor: category.pillBg,
                            color: category.pillText,
                            borderColor: category.pillBorder,
                          }}
                          className="inline-flex items-center justify-center rounded-full border-[1.5px] px-3 py-1.5 sm:px-5 sm:py-2 font-poppins font-medium text-[11px] sm:text-sm md:text-[16px] leading-none cursor-default select-none transition-shadow hover:shadow-md"
                        >
                          {pill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </ScrollRevealCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
