import { projectCases } from '@/data/cases';
import type { Project } from '@/data/projects';
import { simulatorLink } from '@/lib/project-designs';

export function withProjectPage(project: Project): Project {
  const entry = projectCases.find(item => item.id === project.id);
  if (!entry) return project;
  return {
    ...project,
    detailHref: '/proyectos/' + project.id,
    simulatorHref: simulatorLink(project.id),
    finishIds: entry.finishIds,
    location: entry.location,
    duration: entry.duration,
  };
}
