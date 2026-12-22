import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'pointer' | 'view';

const TRAIL_COUNT = 6;

/**
 * Smooth physics-driven cursor dot trail that transforms over links, buttons, and cards.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export default function CursorDotTrail() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: -100, y: -100 });
  const positions = useRef(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }))
  );
  const modeRef = useRef<CursorMode>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let rafId = 0;

    const updateModeFromTarget = (el: EventTarget | null) => {
      if (!(el instanceof Element)) {
        if (modeRef.current !== 'default') {
          modeRef.current = 'default';
          setMode('default');
        }
        return;
      }

      const viewEl = el.closest('[data-cursor="view"]');
      const interactiveEl = el.closest('a, button, [role="button"], input, select, textarea');

      const nextMode: CursorMode = viewEl
        ? 'view'
        : interactiveEl
          ? 'pointer'
          : 'default';

      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      setVisible(true);
      updateModeFromTarget(e.target);
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const tick = () => {
      const pts = positions.current;
      // Lead dot tracks pointer smoothly; subsequent dots follow with progressive ease
      pts[0].x += (target.current.x - pts[0].x) * 0.34;
      pts[0].y += (target.current.y - pts[0].y) * 0.34;

      for (let i = 1; i < TRAIL_COUNT; i++) {
        const ease = Math.max(0.16, 0.32 - i * 0.032);
        pts[i].x += (pts[i - 1].x - pts[i].x) * ease;
        pts[i].y += (pts[i - 1].y - pts[i].y) * ease;
      }

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const el = dotsRef.current[i];
        if (!el) continue;
        el.style.transform = `translate3d(${pts[i].x}px, ${pts[i].y}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pts[0].x}px, ${pts[0].y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (!enabled) return null;

  const isInteractive = mode !== 'default';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Transforming outer halo / badge that morphs over buttons, links, and cards */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
            mode === 'view'
              ? 'w-14 h-14 bg-[#e8ff78] border-2 border-black shadow-[0_8px_24px_rgba(0,0,0,0.28)] scale-100'
              : mode === 'pointer'
                ? 'w-11 h-11 bg-[#6e63ff]/20 border-2 border-[#e8ff78] shadow-[0_0_16px_rgba(110,99,255,0.45)] backdrop-blur-[1px] scale-100'
                : 'w-7 h-7 border border-[#6e63ff]/60 bg-transparent scale-75 opacity-70'
          } ${pressed ? '!scale-75' : ''}`}
        >
          {mode === 'view' && (
            <span className="font-poppins font-bold text-[10px] tracking-widest text-black">
              VIEW
            </span>
          )}
        </div>
      </div>

      {/* Natural physics dot trail */}
      {Array.from({ length: TRAIL_COUNT }).map((_, idx) => {
        const size = Math.max(4, 10 - idx * 1.1);
        const opacity = isInteractive
          ? idx === 0
            ? mode === 'view'
              ? 0
              : 0.9
            : 0
          : Math.max(0.18, 0.92 - idx * 0.14);

        return (
          <div
            key={idx}
            ref={(el) => {
              dotsRef.current[idx] = el;
            }}
            className="fixed top-0 left-0 will-change-transform"
          >
            <div
              style={{
                width: size,
                height: size,
                opacity,
              }}
              className={`rounded-full transition-[opacity,transform,background-color] duration-200 ${
                idx === 0
                  ? 'bg-[#e8ff78] ring-1 ring-black/60'
                  : idx % 2 === 1
                    ? 'bg-[#6e63ff]'
                    : 'bg-[#db5eb6]'
              } ${pressed && idx === 0 ? 'scale-125' : 'scale-100'}`}
            />
          </div>
        );
      })}
    </div>
  );
}
