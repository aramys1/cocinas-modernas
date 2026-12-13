import { connection } from 'next/server';
import Cotizar from '@/components/Cotizar';
import ProjectGallery from '@/components/ProjectGallery';
import { projectPhoto, publishedProjects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';

const cover = projectPhoto('cocina-gris-torre-lateral');

const galleryMetadata = pageMetadata(
  'Galería de muebles a medida en Panamá',
  'Explora cocinas, clósets, muebles de TV y remodelaciones. Encuentra ideas para tu próximo proyecto a medida en Panamá.',
  '/galeria',
  cover.image,
  cover.alt,
);

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<{ proyecto?: string; foto?: string }>;
}) {
  const { proyecto, foto } = await searchParams;
  const project = publishedProjects.find(p => p.id === proyecto);
  if (!project) return galleryMetadata;
  const view = project.views?.[Number(foto) - 2] ?? project;
  const metadata = pageMetadata(project.title, project.description ?? project.alt, '/galeria', view.image, view.alt);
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
      <ProjectGallery projects={publishedProjects} />
      <Cotizar />
    </main>
  );
}
