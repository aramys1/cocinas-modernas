'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import { Copy, Share2 } from 'lucide-react';
import type { Finish } from '@/data/finishes';
import type { Project } from '@/data/projects';
import { referenceLimit } from '@/lib/contact';
import { addIdeas, quoteType, requestQuote } from '@/lib/ideas';
import { siteUrl, whatsappLink } from '@/lib/site-config';
import SaveIdea from './SaveIdea';

type Props = {
  projects: Project[];
  materials: Finish[];
  shared: boolean;
  savedIds: Set<string>;
};

const subscribe = () => () => {};

function ShareCollection({ url }: { url: string }) {
  const [notice, setNotice] = useState('');
  const canShare = useSyncExternalStore(subscribe, () => typeof navigator.share === 'function', () => false);
  async function share(native: boolean) {
    setNotice('');
    try {
      if (native) {
        await navigator.share({ title: 'Ideas para mi proyecto', url });
      } else {
        await navigator.clipboard.writeText(url);
        setNotice('Enlace copiado');
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setNotice('manual');
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-x-5">
      <button type="button" className="text-link" onClick={() => share(false)}>
        <Copy aria-hidden="true" size={16} />Copiar enlace
      </button>
      {canShare && (
        <button type="button" className="text-link" onClick={() => share(true)}>
          <Share2 aria-hidden="true" size={16} />Compartir
        </button>
      )}
      <div role="status" className="text-sm">
        {notice === 'manual' ? (
          <label className="block py-2">Copia el enlace de esta selección
            <input className="mt-1 block w-full rounded-sm border bg-white p-2 text-base" readOnly value={url} onFocus={event => event.target.select()} />
          </label>
        ) : notice}
      </div>
    </div>
  );
}

export default function IdeaCollection({ projects, materials, shared, savedIds }: Props) {
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => siteUrl);
  const ids = [...projects, ...materials].map(item => item.id);
  const url = origin + '/galeria?ideas=' + ids.join(',');
  const types = new Set(projects.map(p => quoteType(p.category, p.topics?.[0])));
  const projectType = types.size === 1 ? [...types][0] : '';
  const names = [...projects.map(p => p.title), ...materials.map(m => m.name)].join(', ');
  const details = 'Mis referencias: ' + names + '\n' + url;
  const reference = details.length <= referenceLimit ? details : 'Mi selección: ' + url;
  const groups = new Set(materials.map(material => material.group));
  const allSaved = ids.every(id => savedIds.has(id));

  return (
    <>
      <div className="my-6 rounded-sm bg-paper p-5 md:px-7">
        <h2 className="font-display text-2xl font-semibold">{shared ? 'Ideas compartidas' : 'Mis favoritos'}</h2>
        <p className="mt-2 text-sm leading-relaxed">
          {shared ? 'Puedes guardar estas ideas junto a tus favoritos en este navegador.' : 'Tus favoritos se guardan en este navegador. El enlace y la cotización incluyen toda la selección, incluso si filtras los proyectos.'}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
          <a className="button-primary" href={whatsappLink('Hola, quisiera cotizar esta selección. ' + (details.length < 1200 ? details : url))} target="_blank" rel="noopener noreferrer">
            Cotizar por WhatsApp
          </a>
          <button type="button" className="text-link" onClick={() => requestQuote(projectType, reference)}>Usar el formulario</button>
          <ShareCollection key={url} url={url} />
          {shared && (allSaved ? (
            <Link className="text-link" href="/galeria?favoritos=1">Ver mis favoritos</Link>
          ) : (
            <button type="button" className="text-link" onClick={() => addIdeas(ids)}>Guardar todo en favoritos</button>
          ))}
        </div>
      </div>
      {[...groups].map(group => (
        <section className="mb-7" key={group}>
          <h3 className="mb-3 font-display text-xl font-semibold">{group}</h3>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {materials.filter(m => m.group === group).map(material => (
              <li key={material.id} className="flex items-center gap-3 border-b border-black/10 py-2">
                <Link className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline [overflow-wrap:anywhere]" href={'/materiales#' + material.id}>
                  {material.image ? (
                    <Image width={64} height={64} src={material.image} alt="" className="size-14 shrink-0 rounded-sm object-cover sm:size-16" />
                  ) : material.color && (
                    <span className="size-14 shrink-0 rounded-sm border border-black/10 sm:size-16" style={{ backgroundColor: material.color }} />
                  )}
                  {material.name}
                </Link>
                <SaveIdea id={material.id} label={material.name} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Link className="text-link mb-3" href="/materiales">Explorar materiales</Link>
    </>
  );
}
