import { connection } from 'next/server';
import Link from 'next/link';
import type { Metadata } from 'next';
import { projectCases } from '@/data/cases';
import ProjectDirectory from './ProjectDirectory';
import Cotizar from '@/components/Cotizar';
import ProjectGallery from '@/components/ProjectGallery';
import { projectPhoto, publishedProjects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';
import { isPublicSite } from '@/lib/site-config';
import { withProjectPage } from '@/lib/project-pages';

const cover = projectPhoto('cocina-gris-torre-lateral');

const galleryMetadata = pageMetadata(
  'Galería de muebles a medida en Panamá',
  'Explora cocinas, clósets, muebles de TV y remodelaciones. Encuentra ideas para tu próximo proyecto a medida en Panamá.',
  '/galeria',
  cover.image,
  cover.alt,
);

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<{ proyecto?: string; foto?: string; favoritos?: string; ideas?: string }>;
}): Promise<Metadata> {
  const { proyecto, foto, favoritos, ideas } = await searchParams;
  if (favoritos === '1' || ideas !== undefined) {
    const title = ideas !== undefined ? 'Ideas compartidas' : 'Mis favoritos';
    return {
      ...pageMetadata(title, 'Revisa tus referencias de mobiliario y acabados para cotizar un proyecto a medida.', '/galeria', cover.image, cover.alt),
      robots: { index: false, follow: isPublicSite },
    };
  }
  const project = publishedProjects.find(p => p.id === proyecto);
  if (!project) return galleryMetadata;
  const view = project.views?.[Number(foto) - 2] ?? project;
  const metadata = pageMetadata(project.title, project.description ?? project.alt, withProjectPage(project).detailHref ?? '/galeria', view.image, view.alt);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      url: '/galeria?proyecto=' + project.id + (view === project ? '' : '&foto=' + Number(foto)),
    },
  };
}

export default async function GaleriaPage() {
  await connection();
  return (
    <main id="contenido" tabIndex={-1} className="bg-white">
      <header className="site-width pt-24 pb-5 md:pt-32 md:pb-8">
        <h1 className="page-title">Galería de proyectos</h1>
        <p className="mt-3 text-muted sm:text-lg">
          Abre un proyecto o guarda tus favoritos para cotizarlos juntos.
        </p>
      </header>
      <ProjectGallery projects={publishedProjects.map(withProjectPage)} />
      <ProjectDirectory>
        {locations.map(location => (
          <div key={location} className="break-inside-avoid pb-5">
            <h3 className="font-display text-xl font-semibold">{location}</h3>
            <ul>
              {projectCases.filter(item => item.location === location).map(item => (
                <li key={item.id}>
                  <Link href={'/proyectos/' + item.id} prefetch={false} className="text-link py-2">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </ProjectDirectory>
      <Cotizar />
    </main>
  );
}

const locations = [...new Set(projectCases.map(item => item.location))]
  .sort((a, b) => a.localeCompare(b, 'es'));
