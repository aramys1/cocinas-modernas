'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { ProjectCategory } from '@/data/projects';
import { HeroImages, type HeroPhotos } from './ServiceHero';

type Slide = HeroPhotos & { category: ProjectCategory };

const labels = {
  cocinas: 'Ver cocinas',
  closets: 'Ver clósets',
  'centros-de-tv': 'Ver centros de TV',
  remodelaciones: 'Ver remodelaciones',
};

const control = 'grid size-11 place-items-center rounded-full text-walnut hover:bg-black/5';

export default function HomeHero({ slides }: { slides: Slide[] }) {
  const region = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const slide = slides[index];
  const rotating = !paused && !hovered && visible;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const respectMotion = () => {
      if (motion.matches) setPaused(true);
    };
    respectMotion();
    motion.addEventListener('change', respectMotion);

    let inView = false;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(region.current!);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
      motion.removeEventListener('change', respectMotion);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      setIndex(current => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [rotating, slides.length]);

  function move(direction: number) {
    setPaused(true);
    setIndex(current => (current + direction + slides.length) % slides.length);
  }

  return (
    <div
      ref={region}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos destacados"
      className="min-w-0 lg:-ml-5 lg:-mr-8"
      onFocus={event => {
        if (event.target.matches(':focus-visible')) setPaused(true);
      }}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div
        className="-mx-[clamp(1.25rem,6.25vw,1.5rem)] aspect-[4/3] select-none [touch-action:pan-y_pinch-zoom] sm:aspect-[16/10] md:-mx-6 lg:mx-0 lg:aspect-[4/3]"
        onTouchStart={({ touches }) => {
          const finger = touches[0];
          swipe.current = touches.length === 1 ? { x: finger.clientX, y: finger.clientY } : null;
        }}
        onTouchCancel={() => { swipe.current = null; }}
        onTouchEnd={({ changedTouches }) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const dx = changedTouches[0].clientX - start.x;
          const dy = changedTouches[0].clientY - start.y;
          if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            move(dx < 0 ? 1 : -1);
          }
        }}
      >
        <HeroImages
          {...slide}
          preload={index === 0}
          sizes="(min-width: 1584px) 902px, (min-width: 1024px) 57vw, (min-width: 768px) calc(100vw - 48px), 100vw"
        />
      </div>
      <div className="mt-1 flex items-center justify-between gap-1">
        <div aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
          <span className="sr-only">{index + 1} de {slides.length}. </span>
          <Link
            href={`/galeria?categoria=${slide.category}`}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-walnut underline-offset-4 hover:underline"
          >
            {labels[slide.category]}
            <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            className={control}
            aria-label={paused ? 'Reanudar presentación' : 'Pausar presentación'}
            onClick={() => setPaused(current => !current)}
          >
            {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
          </button>
          <button type="button" className={control} aria-label="Proyecto anterior" onClick={() => move(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <span aria-hidden="true" className="hidden text-sm tabular-nums text-muted sm:block">
            {index + 1} / {slides.length}
          </span>
          <button type="button" className={control} aria-label="Proyecto siguiente" onClick={() => move(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
