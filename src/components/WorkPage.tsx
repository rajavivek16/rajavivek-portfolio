import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Layers, Palette, FolderGit2, Sparkles } from 'lucide-react';
import {
  GRAPHIC_WORKS,
  GRAPHIC_CATEGORIES,
  ALL_UIUX_WORKS,
  FEATURED_PROJECTS,
  GraphicCategory,
} from '../data/portfolioData';
import Navbar, { PageView } from './Navbar';
import ContactAndFooter from './ContactAndFooter';
import ScrollRevealCard from './ScrollRevealCard';
import { SelectedProject } from './ProjectModal';
import { WorkTab } from './WorksSection';

interface WorkPageProps {
  currentPage: PageView;
  initialTab: WorkTab;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateWork: () => void;
  onSelectProject: (project: SelectedProject) => void;
  onOpenContact: () => void;
}

export default function WorkPage({
  currentPage,
  initialTab,
  onNavigateHome,
  onNavigateWork,
  onSelectProject,
  onOpenContact,
}: WorkPageProps) {
  const [activeTab, setActiveTab] = useState<WorkTab>(initialTab);
  const [activeGraphicCategory, setActiveGraphicCategory] = useState<'All' | GraphicCategory>('All');
  const [mousePos, setMousePos] = useState({ x: 50, y: 20 });

  const filteredGraphic = useMemo(() => {
    if (activeGraphicCategory === 'All') return GRAPHIC_WORKS;
    return GRAPHIC_WORKS.filter((item) => item.category === activeGraphicCategory);
  }, [activeGraphicCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: GRAPHIC_WORKS.length };
    for (const cat of GRAPHIC_CATEGORIES) {
      counts[cat] = GRAPHIC_WORKS.filter((i) => i.category === cat).length;
    }
    return counts;
  }, []);

  const tabs: { id: WorkTab; label: string; count: number; icon: JSX.Element }[] = [
    {
      id: 'all',
      label: 'All Works',
      count: GRAPHIC_WORKS.length + ALL_UIUX_WORKS.length + FEATURED_PROJECTS.length,
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      id: 'graphic',
      label: 'Graphic Design',
      count: GRAPHIC_WORKS.length,
      icon: <Palette className="w-4 h-4" />,
    },
    {
      id: 'uiux',
      label: 'UI-UX',
      count: ALL_UIUX_WORKS.length,
      icon: <Layers className="w-4 h-4" />,
    },
    {
      id: 'projects',
      label: 'Projects',
      count: FEATURED_PROJECTS.length,
      icon: <FolderGit2 className="w-4 h-4" />,
    },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onMouseMove={handleMouseMove}
      className="min-h-screen w-full bg-white bg-varen-grid-light relative overflow-hidden"
    >
      {/* Varen-inspired subtle pointer ambient highlight & grain */}
      <div className="pointer-events-none fixed inset-0 varen-noise z-0" />
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${mousePos.x}% ${mousePos.y}%, rgba(110, 99, 255, 0.08), transparent 60%)`,
        }}
      />

      {/* Light Header Variant */}
      <div className="relative z-20 border-b border-black/10 bg-white/80 backdrop-blur-md">
        <Navbar
          currentPage={currentPage}
          onNavigateHome={onNavigateHome}
          onNavigateWork={onNavigateWork}
          variant="work"
        />
        <div className="h-3" />
      </div>

      {/* Main Archive Container */}
      <main className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16">
        {/* Back button + Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <motion.button
              type="button"
              onClick={() => onNavigateHome('top')}
              whileHover={{ x: -3 }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-600 hover:text-[#6e63ff] transition-colors mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </motion.button>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-hero-display text-black text-[56px] sm:text-[84px] lg:text-[106px] leading-[0.88]"
              >
                SELECTED <span className="text-[#6e63ff]">WORK.</span>
              </motion.h1>
            </div>
            <p className="font-poppins text-neutral-600 text-sm sm:text-base max-w-2xl mt-3">
              Browse every poster, logo, merch piece, UI/UX screen, and full-stack project—organized by discipline and category.
            </p>
          </div>

          {/* Interactive Discipline Switcher with Framer Motion layoutId */}
          <div className="flex flex-wrap gap-2 bg-neutral-100/90 p-1.5 rounded-2xl border border-black/10 self-start md:self-end">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isSelected ? 'text-white' : 'text-neutral-700 hover:text-black'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#6e63ff] rounded-xl shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.icon}
                    {tab.label}
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-[#e8ff78] text-black'
                          : 'bg-black/10 text-neutral-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* GRAPHIC DESIGN SECTION */}
        {(activeTab === 'all' || activeTab === 'graphic') && (
          <section className="mb-20">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-7">
              <div className="flex items-stretch gap-3">
                <div className="w-[7px] rounded-full bg-[#db5eb6] shrink-0" />
                <div>
                  <h2 className="font-nav-display text-[#6e63ff] text-4xl sm:text-5xl leading-none">
                    GRAPHIC DESIGN
                  </h2>
                  <p className="font-poppins text-xs sm:text-sm text-neutral-600 mt-1">
                    Categorized from your artwork collection — click any category pill to filter
                  </p>
                </div>
              </div>

              {/* Category Filter Pills from filenames (category) — scrollable chip strip on mobile */}
              <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar pb-1 sm:pb-0 gap-2">
                {(['All', ...GRAPHIC_CATEGORIES] as const).map((cat) => {
                  const isActive = activeGraphicCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveGraphicCategory(cat)}
                      className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#e8ff78] text-black border-black shadow-[3px_3px_0px_#000]'
                          : 'bg-white text-neutral-700 border-black/15 hover:border-black'
                      }`}
                    >
                      {cat}{' '}
                      <span className="opacity-65 ml-0.5">({categoryCounts[cat]})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5"
            >
              <AnimatePresence mode="popLayout">
                {filteredGraphic.map((item) => (
                  <motion.button
                    key={item.id}
                    layout
                    data-cursor="view"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ y: -6 }}
                    onClick={() =>
                      onSelectProject({
                        type: 'graphic',
                        item,
                        list: filteredGraphic,
                      })
                    }
                    className="group relative rounded-2xl overflow-hidden bg-neutral-950 border border-black/10 text-left cursor-pointer shadow-sm hover:shadow-[0_18px_40px_rgba(110,99,255,0.18)] transition-shadow"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-neutral-900">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent flex flex-col justify-between p-4">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-[#e8ff78] text-black text-[10px] font-bold tracking-wider uppercase">
                          {item.category}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-nav-display text-2xl text-white leading-none">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-white/75 line-clamp-1 mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </section>
        )}

        {/* UI-UX SECTION */}
        {(activeTab === 'all' || activeTab === 'uiux') && (
          <section className="mb-20">
            <div className="flex items-stretch gap-3 mb-7">
              <div className="w-[7px] rounded-full bg-[#db5eb6] shrink-0" />
              <div>
                <h2 className="font-nav-display text-[#6e63ff] text-4xl sm:text-5xl leading-none">
                  UI-UX INTERFACES
                </h2>
                <p className="font-poppins text-xs sm:text-sm text-neutral-600 mt-1">
                  Web interfaces, mobile flows, and product prototypes — click any screen to inspect full gallery
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ALL_UIUX_WORKS.map((item, idx) => (
                <ScrollRevealCard
                  key={item.id}
                  index={idx}
                  parallaxOffset={20}
                  tiltAngle={5}
                >
                  <motion.button
                    data-cursor="view"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: (idx % 6) * 0.05 }}
                    whileHover={{ y: -6 }}
                    onClick={() => onSelectProject({ type: 'uiux', item })}
                    className="w-full h-full group rounded-2xl overflow-hidden bg-white border border-black/10 text-left cursor-pointer shadow-sm hover:shadow-[0_20px_42px_rgba(110,99,255,0.16)] transition-all"
                  >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100 relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm text-[#e8ff78] text-[10px] font-semibold tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-nav-display text-2xl sm:text-3xl text-black leading-none group-hover:text-[#6e63ff] transition-colors">
                        {item.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#6e63ff] transition-colors shrink-0" />
                    </div>
                    <p className="font-poppins text-xs sm:text-sm text-neutral-600 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  </motion.button>
                </ScrollRevealCard>
              ))}
            </div>
          </section>
        )}

        {/* FEATURED PROJECTS SECTION */}
        {(activeTab === 'all' || activeTab === 'projects') && (
          <section>
            <div className="flex items-stretch gap-3 mb-7">
              <div className="w-[7px] rounded-full bg-[#6e63ff] shrink-0" />
              <div>
                <h2 className="font-nav-display text-[#6e63ff] text-4xl sm:text-5xl leading-none">
                  FEATURED PROJECTS
                </h2>
                <p className="font-poppins text-xs sm:text-sm text-neutral-600 mt-1">
                  Full-stack web development, design systems, and 3D web builds
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {FEATURED_PROJECTS.map((project, idx) => (
                <ScrollRevealCard
                  key={project.id}
                  index={idx}
                  parallaxOffset={26}
                  tiltAngle={6}
                >
                  <motion.button
                    type="button"
                    data-cursor="view"
                    onClick={() => onSelectProject({ type: 'project', item: project })}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    whileHover={{ y: -6, scale: 1.01 }}
                    style={{ backgroundColor: project.cardBg }}
                    className="w-full h-full rounded-[25px] p-5 text-left flex flex-col justify-between group cursor-pointer shadow-[0_12px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.16)] transition-shadow"
                  >
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span
                      style={{ color: project.numberColor }}
                      className="font-nav-display text-[36px] leading-none"
                    >
                      {project.number}
                    </span>
                    <span className="w-[42px] h-[42px] rounded-full bg-white text-black flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="w-full aspect-[382/223] rounded-[15px] bg-white overflow-hidden mb-3.5">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="px-1">
                    <h3
                      style={{ color: project.titleColor }}
                      className="font-nav-display text-3xl sm:text-4xl leading-none"
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{ color: project.subtitleColor }}
                      className="font-poppins text-xs font-medium tracking-wider uppercase mt-1"
                    >
                      {project.subtitle}
                    </p>
                  </div>
                  </motion.button>
                </ScrollRevealCard>
              ))}
            </div>
          </section>
        )}
      </main>

      <ContactAndFooter
        onNavigateHome={onNavigateHome}
        onNavigateWork={onNavigateWork}
        onOpenContact={onOpenContact}
      />
    </motion.div>
  );
}
