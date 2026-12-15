'use client';

import { useState } from 'react';
import type { Project } from '@/data/projects';
import { projectLink, quoteType, requestQuote } from '@/lib/ideas';
import SaveIdea from './SaveIdea';
import Link from 'next/link';

export default function ProjectTools({ project, photo, close }: {
  project: Project; photo: number; close: () => void;
}) {
  const topic = window.location.pathname === '/mobiliario-comercial' ? 'Comercial' : project.topics?.[0];
  const [notice, setNotice] = useState('');
  const link = new URL(projectLink(project, photo), window.location.origin).href;
  async function share(native: boolean) {
    try {
      if (native && navigator.share) {
        await navigator.share({ title: project.title, url: link });
      } else {
        await navigator.clipboard.writeText(link);
        setNotice('Enlace copiado');
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) setNotice(link);
    }
  }
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 text-sm">
        <SaveIdea id={project.id} label={project.title} />
        {project.detailHref && <Link className="inline-flex min-h-11 items-center underline" href={project.detailHref}>Conocer el proyecto ↗</Link>}
        {project.simulatorHref && <Link className="inline-flex min-h-11 items-center underline" href={project.simulatorHref}>Probar en el simulador →</Link>}
        <button className="min-h-11 hover:underline" onClick={() => share(false)}>Copiar enlace</button>
        {'share' in navigator && <button className="min-h-11 hover:underline" onClick={() => share(true)}>Compartir</button>}
        <button className="min-h-11 underline underline-offset-4" onClick={() => {
          close();
          requestAnimationFrame(() => requestQuote(quoteType(project.category, topic),
            project.title + ' · Foto ' + (photo + 1) + ' · ' + link));
        }}>Usar formulario</button>
      </div>
      <p role="status" className="break-all text-sm text-gold">{notice}</p>
    </>
  );
}
