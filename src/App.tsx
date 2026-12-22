import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import HeroSection from './components/HeroSection';
import AboutAndSkillsSection from './components/AboutAndSkillsSection';
import ProcessSection from './components/ProcessSection';
import WorksSection, { WorkTab } from './components/WorksSection';
import ContactAndFooter from './components/ContactAndFooter';
import CursorDotTrail from './components/CursorDotTrail';
import type { SelectedProject } from './components/ProjectModal';
import { PageView } from './components/Navbar';

const WorkPage = lazy(() => import('./components/WorkPage'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ContactModal = lazy(() => import('./components/ContactModal'));

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(() =>
    window.location.hash === '#/work' ? 'work' : 'home'
  );
  const [workInitialTab, setWorkInitialTab] = useState<WorkTab>('all');
  const [selectedProject, setSelectedProject] = useState<SelectedProject>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/work') {
        setCurrentPage('work');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -12 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateHome = (sectionId?: string) => {
    if (currentPage !== 'home') {
      window.location.hash = '';
      setCurrentPage('home');
      setTimeout(() => {
        if (sectionId && sectionId !== 'top') {
          scrollToSection(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 280);
      return;
    }

    if (sectionId && sectionId !== 'top') {
      scrollToSection(sectionId);
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateWork = (tab: WorkTab = 'all') => {
    setWorkInitialTab(tab);
    if (currentPage !== 'work') {
      window.location.hash = '#/work';
      setCurrentPage('work');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full bg-white text-black selection:bg-[#e8ff78] selection:text-black">
      {/* Expressive Cursor Dot Trail */}
      <CursorDotTrail />

      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[4px] bg-[#e8ff78] origin-left z-50 pointer-events-none shadow-[0_0_8px_rgba(232,255,120,0.75)]"
      />

      <AnimatePresence mode="wait">
        {currentPage === 'work' ? (
          <Suspense
            fallback={
              <div className="min-h-screen w-full flex items-center justify-center bg-white">
                <div className="w-10 h-10 rounded-full border-4 border-[#6e63ff] border-t-transparent animate-spin" />
              </div>
            }
          >
            <WorkPage
              key={`work-${workInitialTab}`}
              currentPage={currentPage}
              initialTab={workInitialTab}
              onNavigateHome={handleNavigateHome}
              onNavigateWork={() => handleNavigateWork('all')}
              onSelectProject={setSelectedProject}
              onOpenContact={() => setContactOpen(true)}
            />
          </Suspense>
        ) : (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <HeroSection
              currentPage={currentPage}
              onNavigateHome={handleNavigateHome}
              onNavigateWork={() => handleNavigateWork('all')}
            />
            <AboutAndSkillsSection />
            <ProcessSection onStartProject={() => setContactOpen(true)} />
            <WorksSection
              onSelectProject={setSelectedProject}
              onOpenWorkPage={(tab) => handleNavigateWork(tab)}
            />
            <ContactAndFooter
              onNavigateHome={handleNavigateHome}
              onNavigateWork={() => handleNavigateWork('all')}
              onOpenContact={() => setContactOpen(true)}
            />
          </motion.main>
        )}
      </AnimatePresence>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onSelectProject={setSelectedProject}
          />
        </Suspense>
      )}

      {contactOpen && (
        <Suspense fallback={null}>
          <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
