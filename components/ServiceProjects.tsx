import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import ProjectGrid from './ProjectGrid';
import { withProjectPage } from '@/lib/project-pages';

type ServiceProjectsProps = {
  title: string;
  projects: Project[];
  galleryHref: string;
};

export default function ServiceProjects({
  title,
  projects,
  galleryHref,
}: ServiceProjectsProps) {
  return (
    <section id="proyectos" tabIndex={-1} className="site-width py-14 md:py-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 md:mb-9">
        <h2 className="section-title">{title}</h2>
        <Link href={galleryHref} className="text-link">
          Ver en la galería
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <ProjectGrid projects={projects.map(withProjectPage)} />
    </section>
  );
}
