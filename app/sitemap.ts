import type { MetadataRoute } from 'next';
import { projectCases } from '@/data/cases';
import { projectPhoto } from '@/data/projects';
import { absoluteUrl, isPublicSite, sitePaths } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  // Never advertise localhost URLs to search engines on an unconfigured preview.
  if (!isPublicSite) return [];
  const pages = sitePaths.map(path => ({ url: absoluteUrl(path) }));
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
