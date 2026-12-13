'use client';

import { useState, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Phone,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Modal from './Modal';
import { projectCategories, type Project } from '@/data/projects';
import { siteConfig, whatsappLink } from '@/lib/site-config';

export type GalleryProject = Omit<Project, 'alt'> & { alt?: string };
type Props = {
  projects: GalleryProject[];
  currentIndex: number;
  onClose: () => void;
  onChange: (index: number) => void;
  viewIndex?: number;
  onView?: (index: number) => void;
  link?: string;
  tools?: ReactNode;
};
const control =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition-colors hover:bg-white hover:text-black disabled:opacity-40';

function ZoomableImage({ project, move }: { project: GalleryProject; move: (delta: number) => void }) {
  const start = useRef<{x:number;y:number} | null>(null);
  const [zoom, setZoom] = useState(1);
  return (
    <>
      <div className="absolute inset-0 overflow-auto overscroll-contain">
        <button
          type="button"
          onTouchStart={e => {
            const t = e.touches[0];
            start.current = zoom === 1 && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchEnd={e => {
            const origin = start.current;
            start.current = null;
            if (!origin || e.touches.length) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - origin.x;
            if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(t.clientY - origin.y)) move(dx < 0 ? 1 : -1);
          }}
          aria-label={zoom > 1 ? 'Restablecer zoom' : 'Ampliar imagen'}
          aria-pressed={zoom > 1}
          onClick={() => setZoom(zoom === 1 ? 1.8 : 1)}
          className="relative block min-h-full min-w-full focus-visible:outline-offset-[-4px]"
          style={{
            width: `${zoom * 100}%`,
            height: `${zoom * 100}%`,
            touchAction: zoom === 1 ? 'pan-y pinch-zoom' : 'manipulation',
            cursor: zoom > 1 ? 'zoom-out' : 'zoom-in',
          }}
        >
          <Image
            src={project.image}
            alt={project.alt || project.title}
            fill
            loading="eager"
            unoptimized={project.image.startsWith('/proyectos/')}
            quality={85}
            sizes={zoom > 1 ? '1800px' : '(max-width: 1023px) 100vw, (max-width: 1500px) 70vw, 1100px'}
            className="object-contain"
          />
        </button>
      </div>
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/80 p-1.5 text-white">
        <button
          type="button"
          onClick={() => setZoom((value) => Math.max(1, value - 0.5))}
          disabled={zoom <= 1}
          aria-label="Alejar imagen"
          className={control}
        >
          <ZoomOut size={19} />
        </button>
        <output
          className="min-w-14 text-center text-sm"
          aria-label="Nivel de zoom"
        >
          {Math.round(zoom * 100)}%
        </output>
        <button
          type="button"
          onClick={() => setZoom((value) => Math.min(2.5, value + 0.5))}
          disabled={zoom >= 2.5}
          aria-label="Acercar imagen"
          className={control}
        >
          <ZoomIn size={19} />
        </button>
      </div>
    </>
  );
}

export default function ImageLightbox({
  projects,
  currentIndex,
  onClose,
  onChange, viewIndex = 0, onView, link, tools,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const project = projects[currentIndex];
  if (!project) return null;
  const photos = [project, ...(project.views ?? [])];
  const photo = photos[viewIndex] ?? project;
  const video = 'video' in photo ? photo.video : undefined;
  const change = (delta: number) => {
    onChange((currentIndex + delta + projects.length) % projects.length);
  };
  const details = [
    ['Ubicación', project.location],
    ['Tipo de proyecto', project.projectType],
    ['Duración / instalación', project.duration],
  ].filter(([, value]) => value?.trim());
  return (
    <Modal
      label="Galería de proyectos"
      onClose={expanded ? () => setExpanded(false) : onClose}
      className="lightbox-modal"
      onKeyDown={(event) => {
        // Arrow keys pan the enlarged image; elsewhere they navigate the gallery.
        if (
          (event.target as HTMLElement).closest(
            'video, [aria-label="Restablecer zoom"]',
          )
        )
          return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          change(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className={expanded ? 'fixed inset-0 bg-black' : 'relative mx-auto w-full max-w-[1500px] overflow-hidden rounded-md bg-[#211e1b] lg:grid lg:grid-cols-[minmax(0,1fr)_360px]'}>
        <div className={expanded ? 'relative h-full' : 'relative h-[45svh] min-h-[250px] overflow-hidden bg-black sm:h-[60svh] lg:h-[82svh]'}>
          <button type="button" aria-label={expanded ? 'Volver a los detalles' : 'Pantalla completa'}
            onClick={() => setExpanded(value => !value)}
            className={control + ' absolute left-3 top-3 z-20 text-xl'}>
            <span aria-hidden="true">{expanded ? '↙' : '⛶'}</span>
          </button>
          {photo.label && !video && (
            <span className="pointer-events-none absolute left-1/2 top-4 z-10 -translate-x-1/2 whitespace-nowrap rounded-sm bg-black/75 px-3 py-1.5 text-sm text-white">
              {photo.label === 'Render' ? 'Render ilustrativo' : photo.label}
            </span>
          )}
          {video ? (
            <video controls playsInline preload="none" poster={photo.image} src={video}
              aria-label={photo.alt} className="h-full w-full object-contain">
              <a href={video}>Ver el recorrido en video</a>
            </video>
          ) : <ZoomableImage move={delta => {
            const next = viewIndex + delta;
            if (next >= 0 && next < photos.length) onView?.(next);
            else change(delta);
          }} key={photo.image} project={{ ...project, ...photo }} />}
          <button
            type="button"
            onClick={onClose}
            data-modal-close
            aria-label="Cerrar imagen"
            className={`${control} absolute right-3 top-3 z-20`}
          >
            <X size={22} />
          </button>
          {projects.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => change(-1)}
                aria-label="Proyecto anterior"
                className={`${control} absolute left-3 top-1/2 z-10 -translate-y-1/2`}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={() => change(1)}
                aria-label="Proyecto siguiente"
                className={`${control} absolute right-3 top-1/2 z-10 -translate-y-1/2`}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>
        <aside className={expanded ? 'hidden' : 'flex min-w-0 flex-col bg-[#211e1b] p-4 text-white sm:p-6 lg:max-h-[82svh] lg:overflow-y-auto'}>
          <div>
            <p className="mb-2 text-sm font-semibold text-[#D9B37A]">
              {projectCategories[project.category]} · {currentIndex + 1} de {projects.length}
            </p>
            <h2 className="text-2xl font-semibold leading-tight sm:text-3xl">
              {project.title}
            </h2>
            <p className="sr-only" aria-live="polite">
              Proyecto {currentIndex + 1} de {projects.length}
              <span className="sr-only">, {project.title}</span>
            </p>
            {photos.length > 1 && (
              <div className="mt-3">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Vistas del proyecto">
                  {photos.map((item, index) => (
                    <button
                      key={('video' in item && item.video) || item.image}
                      type="button"
                      aria-pressed={index === viewIndex}
                      onClick={() => onView?.(index)}
                      className="flex min-h-11 items-center gap-1 rounded-sm border border-white/50 px-1 text-xs aria-pressed:bg-white aria-pressed:text-black"
                    >
                      <Image width={36} height={36} src={item.image} alt="" className="size-9 object-cover" />
                      <span>{item.label ?? 'Foto ' + (index + 1)}</span>
                    </button>
                  ))}
                </div>
                <p className="sr-only" aria-live="polite">{photo.alt}</p>
              </div>
            )}
          <div className="mt-4">
            <p className="sr-only">Cotizar un proyecto similar</p>
            <a
              href={whatsappLink(
                `Hola, vi el proyecto "${project.title}" en la galería y quisiera cotizar algo similar. ${link ?? ''}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="button-gold w-full gap-3 text-sm"
            >
              <FaWhatsapp size={21} className="shrink-0" />
              Cotizar por WhatsApp
            </a>
            {tools}
          </div>
            {project.description?.trim() && (
              <section className="mt-4">
                <h3 className="sr-only">Sobre el proyecto</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-white/75">
                  {project.description}
                </p>
              </section>
            )}
            {details.length > 0 && (
              <section className="mt-7">
                <h3 className="text-lg font-semibold">Detalles</h3>
                <dl className="mt-3 space-y-4">
                  {details.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-white/65">{label}</dt>
                      <dd className="mt-1 text-sm leading-relaxed">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
            <p className="sr-only">
              También puedes contactarnos al
            </p>
            <a
              href={siteConfig.phoneHref}
              className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold hover:text-[#D9B37A]"
            >
              <Phone size={15} />
              {siteConfig.phone}
            </a>
          {projects.some(item => item.category === project.category && item.id !== project.id) && (
            <div className="mt-4 border-t border-white/20 pt-4">
              <h3 className="font-semibold">Proyectos relacionados</h3>
              {projects.map((item, index) => ({ item, index }))
                .filter(({ item }) => item.category === project.category && item.id !== project.id)
                .slice(0, 2).map(({ item, index }) => (
                  <button type="button" key={item.id}
                    className="block min-h-11 text-left text-sm text-gold underline-offset-4 hover:underline"
                    onClick={event => {
                      const dialog = event.currentTarget.closest('dialog');
                      dialog?.scrollTo(0, 0);
                      event.currentTarget.closest('aside')?.scrollTo(0, 0);
                      dialog?.querySelector<HTMLElement>('[data-modal-close]')?.focus();
                      onChange(index);
                    }}>{item.title} ↗</button>
                ))}
            </div>
          )}
        </aside>
      </div>
    </Modal>
  );
}
