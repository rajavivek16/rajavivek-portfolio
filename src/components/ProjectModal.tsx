import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  GraphicWorkItem,
  UiUxWorkItem,
  FeaturedProjectItem,
} from '../data/portfolioData';

export type SelectedProject =
  | { type: 'graphic'; item: GraphicWorkItem; list?: GraphicWorkItem[] }
  | { type: 'uiux'; item: UiUxWorkItem }
  | { type: 'project'; item: FeaturedProjectItem }
  | null;

interface ProjectModalProps {
  project: SelectedProject;
  onClose: () => void;
  onSelectProject: (project: SelectedProject) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    setGalleryIndex(0);
  }, [project]);

  const galleryImages: string[] = (() => {
    if (!project) return [];
    if (project.type === 'graphic') return [project.item.image];
    if (project.type === 'uiux') {
      return project.item.gallery?.length ? project.item.gallery : [project.item.image];
    }
    return project.item.gallery?.length ? project.item.gallery : [project.item.image];
  })();

  const graphicList = project?.type === 'graphic' ? project.list : undefined;
  const graphicIdx =
    project?.type === 'graphic' && graphicList
      ? graphicList.findIndex((i) => i.id === project.item.id)
      : -1;

  const canSwitchGraphic = Boolean(graphicList && graphicList.length > 1 && graphicIdx !== -1);

  const goPrevGraphic = () => {
    if (!canSwitchGraphic || !graphicList) return;
    const prev = graphicList[(graphicIdx - 1 + graphicList.length) % graphicList.length];
    onSelectProject({ type: 'graphic', item: prev, list: graphicList });
  };

  const goNextGraphic = () => {
    if (!canSwitchGraphic || !graphicList) return;
    const next = graphicList[(graphicIdx + 1) % graphicList.length];
    onSelectProject({ type: 'graphic', item: next, list: graphicList });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        if (galleryImages.length > 1) {
          setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);
        } else if (canSwitchGraphic) {
          goPrevGraphic();
        }
      }
      if (e.key === 'ArrowRight') {
        if (galleryImages.length > 1) {
          setGalleryIndex((i) => (i + 1) % galleryImages.length);
        } else if (canSwitchGraphic) {
          goNextGraphic();
        }
      }
    };
    if (project) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!project) {
    return <AnimatePresence />;
  }

  const badgeLabel =
    project.type === 'graphic'
      ? project.item.category
      : project.type === 'uiux'
        ? project.item.category
        : project.item.subtitle;

  const yearLabel = project.type === 'project' ? '2026' : project.item.year;

  const tags =
    project.type === 'uiux' || project.type === 'project' ? project.item.tags : [];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-black/10 max-h-[92vh] flex flex-col"
        >
          {/* Preview Canvas */}
          <div className="relative w-full h-[300px] sm:h-[420px] bg-[#121216] flex items-center justify-center p-3 sm:p-5 overflow-hidden">
            <img
              src={galleryImages[galleryIndex]}
              alt={project.item.title}
              className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
            />

            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-[#e04e4e] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {(galleryImages.length > 1 || canSwitchGraphic) && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    galleryImages.length > 1
                      ? setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)
                      : goPrevGraphic()
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#6e63ff] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    galleryImages.length > 1
                      ? setGalleryIndex((i) => (i + 1) % galleryImages.length)
                      : goNextGraphic()
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#6e63ff] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Multi-screen thumbnail strip */}
          {galleryImages.length > 1 && (
            <div className="bg-neutral-900 px-5 py-2.5 flex items-center gap-2.5 overflow-x-auto">
              {galleryImages.map((imgSrc, i) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setGalleryIndex(i)}
                  className={`h-12 w-20 rounded-md overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    i === galleryIndex
                      ? 'border-[#e8ff78] scale-105'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img src={imgSrc} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Details */}
          <div className="p-6 sm:p-7 overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6e63ff] text-white text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#e8ff78]" />
                {badgeLabel}
              </span>
              <span className="text-xs font-semibold text-neutral-500">{yearLabel}</span>
            </div>

            <h3 className="font-nav-display text-3xl sm:text-4xl text-black mb-2">
              {project.item.title}
            </h3>

            <p className="font-poppins text-neutral-700 text-sm sm:text-base leading-relaxed">
              {project.item.description}
            </p>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#e8ff78] border border-black text-xs font-semibold text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
