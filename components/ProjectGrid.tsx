'use client';

import { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { projectCategories, type Project } from '@/data/projects';
import SaveIdea from './SaveIdea';
import ProjectTools from './ProjectTools';
import { projectLink } from '@/lib/ideas';
import ImageLightbox from './ImageLightbox';

// A shared link opens its native dialog only after hydration.
const subscribe = () => () => {};

// Match .site-width padding and the 24px gap between project cards.
const mobileWidth = '(min-width: 384px) calc(100vw - 48px), calc(100vw - 40px)';
const twoColumns = '(min-width: 768px) calc(50vw - 60px), (min-width: 640px) calc(50vw - 36px)';

function mediaSummary(project: Project) {
  if (project.views?.some(view => view.video)) return 'Fotos y video';
  if (project.views?.some(view => view.label === 'Render')) return 'Fotos y render';
  return project.views?.length ? (project.views.length + 1) + ' fotos' : '';
}

export default function ProjectGrid({
  projects,
  gallery = false, visible, selected, photo, navigate,
}: {
  projects: Project[];
  gallery?: boolean;
  visible?: number;
  selected?: number;
  photo?: number;
  navigate?: (index: number, view: number) => void;
}) {
  const [local, setLocal] = useState({ index: -1, view: 0 });
  const selectedIndex = selected ?? local.index;
  const view = photo ?? local.view;
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const active = mounted && projects[selectedIndex];
  function open(index: number, view = 0) {
    if (navigate) navigate(index, view);
    else setLocal({ index, view });
  }
  const close = () => open(-1);
  const threeColumns = gallery && projects.length > 2;
  const single = projects.length === 1;
  const imageSizes = threeColumns
    ? `(min-width: 1584px) 480px, (min-width: 1024px) calc((100vw - 144px) / 3), ${twoColumns}, ${mobileWidth}`
    : single
      ? `(min-width: 1584px) 869px, (min-width: 768px) calc(60vw - 81.6px), ${mobileWidth}`
      : `(min-width: 1584px) 732px, ${twoColumns}, ${mobileWidth}`;

  return (
    <>
      <ul className={`grid gap-x-6 gap-y-8 ${single ? '' : 'sm:grid-cols-2'} ${threeColumns ? 'lg:grid-cols-3' : ''}`}>
        {projects.slice(0, visible).map((project, index) => (
          <li key={project.id} className="relative">
            <button
              type="button"
              data-card={index}
              style={{scrollMarginTop: gallery ? 205 : 85}}
              aria-haspopup="dialog"
              aria-label={`Ver proyecto ${project.title}${project.views?.length ? ', ' + mediaSummary(project) : ''}`}
              onClick={() => open(index)}
              className={`group w-full text-left ${single ? 'grid items-center gap-x-10 md:grid-cols-[1.5fr_1fr]' : 'block'}`}
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-paper">
                <Image
                  src={project.image}
                  alt={project.alt}
                  quality={85}
                  fill
                  loading={gallery && index < 3 ? 'eager' : 'lazy'}
                  sizes={imageSizes}
                  style={{ objectPosition: project.position }}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                />
                {project.views?.length ? (
                  <span className="absolute bottom-3 right-3 rounded-sm bg-black/75 px-2 py-1 text-xs text-white">
                    {mediaSummary(project)}
                  </span>
                ) : null}
              </span>
              <span className="flex items-center justify-between gap-4 py-4">
                <span>
                  {gallery && (
                    <span className="mb-1 block text-sm font-medium text-brass">
                      {projectCategories[project.category]}
                    </span>
                  )}
                  <span className="block font-display text-xl font-semibold leading-tight underline-offset-4 group-hover:underline md:text-2xl">
                    {project.title}
                  </span>
                  {single && (
                    <span className="mt-2 block text-sm text-muted">
                      {project.description ?? 'Ampliar fotografía'}
                    </span>
                  )}
                </span>
                <Plus size={23} strokeWidth={1.5} className="shrink-0 text-brass" aria-hidden="true" />
              </span>
            </button>
            {project.detailHref && (
              <Link href={project.detailHref} prefetch={false} className="text-link -mt-2">
                Ver proyecto · {project.location} ↗
                <span className="sr-only">{project.title}</span>
              </Link>
            )}
            <SaveIdea id={project.id} label={project.title} compact />
          </li>
        ))}
      </ul>
      {active && (
        <ImageLightbox
          projects={projects}
          currentIndex={selectedIndex}
          viewIndex={view}
          onView={number => open(selectedIndex, number)}
          onClose={close}
          onChange={open}
          link={new URL(projectLink(active, view), window.location.origin).href}
          tools={<ProjectTools key={active.id + view} project={active} photo={view} close={close} />}
        />
      )}
    </>
  );
}
