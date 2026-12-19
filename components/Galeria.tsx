import { featuredProjects, projectCategories } from '@/data/projects';
import Link from 'next/link';
import SaveIdea from './SaveIdea';
import { withProjectPage } from '@/lib/project-pages';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function Galeria() {
  return (
    <section aria-labelledby="proyectos-titulo" className="bg-white py-14 md:py-20">
      <div className="site-width">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 md:mb-9">
          <h2 id="proyectos-titulo" className="section-title">
            Nuestros proyectos
          </h2>
          <Link href="/galeria" className="text-link">
            Ver todos los proyectos
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {featuredProjects.map((project) => (
            <li key={project.id} className="relative flex min-w-0 flex-col">
              <Link
                href={withProjectPage(project).detailHref ?? '/galeria?proyecto=' + project.id}
                className="group flex flex-1 flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#f1eee9]">
                  <Image
                    src={project.homeImage ?? project.image}
                    alt={project.homeAlt ?? project.alt}
                    quality={85}
                    fill
                    sizes="(min-width: 1584px) 354px, (min-width: 1280px) 25vw, (min-width: 640px) 50vw, calc(100vw - 48px)"
                    style={{ objectPosition: project.position }}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center flex-1 justify-between gap-3 pt-4">
                  <div>
                    <h3 className="text-xl font-semibold group-hover:underline group-hover:underline-offset-4">
                      {projectCategories[project.category]}
                    </h3>
                    <p className="mt-1 text-sm text-[#57514b]">{project.title}</p>
                  </div>
                  <ArrowUpRight size={18} className="shrink-0 text-[#816037]" aria-hidden="true" />
                </div>
              </Link>
              <SaveIdea id={project.id} label={project.title} compact />
              <Link
                href={project.topics?.includes('Baños') ? '/muebles-de-bano' : '/' + project.category}
                className="text-link mt-1 w-fit"
              >
                {project.category === 'cocinas' ? 'Ver cocinas a medida'
                  : project.category === 'closets' ? 'Ver clósets y vestidores'
                  : project.topics?.includes('Baños') ? 'Ver muebles de baño'
                  : 'Ver ' + projectCategories[project.category].toLowerCase()}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
