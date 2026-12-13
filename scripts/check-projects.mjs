import fs from 'node:fs';
import path from 'node:path';
import { projects, projectCategories } from './catalog.mjs';

const ids = new Set();
const root = path.resolve('public');
for (const project of projects) {
  if (!project.id || ids.has(project.id))
    throw new Error(`ID vacío o duplicado: ${project.id}`);
  ids.add(project.id);
  if (!project.title?.trim() || !project.alt?.trim())
    throw new Error(`Falta title o alt: ${project.id}`);
  if (!Object.hasOwn(projectCategories, project.category))
    throw new Error(`Categoría inválida: ${project.id}`);
  const views = project.views ?? [];
  if (views.some(view => !view.alt?.trim() || !view.image))
    throw new Error(`Vista sin imagen o texto alternativo: ${project.id}`);
  for (const image of [project.image, project.homeImage, ...views.flatMap(v => [v.image, v.video])].filter(Boolean)) {
    const file = path.resolve(root, '.' + image);
    if (
      !image.startsWith('/') ||
      !file.startsWith(root + path.sep) ||
      !fs.existsSync(file) ||
      !fs.statSync(file).isFile()
    ) {
      throw new Error(
        `Archivo inexistente o ruta inválida en ${project.id}: ${image}`,
      );
    }
  }
  if (project.homeImage && !project.homeAlt?.trim())
    throw new Error(`Falta homeAlt: ${project.id}`);
}
console.log(`Catálogo válido: ${projects.length} proyectos y sus imágenes.`);
