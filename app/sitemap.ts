import type { MetadataRoute } from 'next';
import { projectCases } from '@/data/cases';
import { featuredProjects, projectPhoto, serviceProjects } from '@/data/projects';
import { absoluteUrl, isPublicSite, sitePaths } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  // Never advertise localhost URLs to search engines on an unconfigured preview.
  if (!isPublicSite) return [];
  // Use the same selections as the rendered grids, including alternate home photos.
  const gridImages: Partial<Record<(typeof sitePaths)[number], string[]>> = {
    '/': featuredProjects.map(project => project.homeImage ?? project.image),
    '/cocinas': serviceProjects('cocinas').map(project => project.image),
    '/closets': serviceProjects('closets').map(project => project.image),
    '/centros-de-tv': serviceProjects('centros-de-tv').map(project => project.image),
    '/remodelaciones': serviceProjects('remodelaciones').map(project => project.image),
  };
  const pages = sitePaths.map(path => ({
    url: absoluteUrl(path),
    images: gridImages[path]?.map(absoluteUrl),
  }));
  const projects = projectCases.map(({ id }) => {
    const project = projectPhoto(id);
    const photos = new Set([project.image, ...(project.views ?? []).map(view => view.image)]);
    return {
      url: absoluteUrl('/proyectos/' + id),
      images: [...photos].map(absoluteUrl),
    };
  });
  return [...pages, ...projects];
}
