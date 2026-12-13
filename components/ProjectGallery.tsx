'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { Heart } from 'lucide-react';
import { parseCategory, projectCategories, type Project } from '@/data/projects';
import { finishes } from '@/data/finishes';
import { quoteType, requestQuote, useIdeas } from '@/lib/ideas';
import { whatsappLink } from '@/lib/site-config';
import ProjectGrid from './ProjectGrid';
import SaveIdea from './SaveIdea';

const selectClass = 'min-h-11 rounded-md border border-[#b8ada1] bg-white px-2 text-base';
const batch = 12;
function options(projects: Project[], field: 'topics' | 'colors') {
  return [...new Set(projects.flatMap(p => p[field] ?? []))];
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const { ids } = useIdeas();
  const top = useRef<HTMLDivElement>(null);
  const category = parseCategory(params.get('categoria'));
  const saved = params.get('favoritos') === '1';
  const selected = projects.filter(p => ids.includes(p.id));
  const materials = finishes.filter(f => ids.includes(f.id));
  const count = selected.length + materials.length;
  const base = (saved ? selected : projects).filter(p => category === 'todos' || p.category === category);
  const topics = options(base, 'topics');
  const topic = topics.find(t => t === params.get('tipo')) ?? '';
  const matching = base.filter(p => !topic || p.topics?.includes(topic));
  const colors = options(matching, 'colors');
  const color = colors.find(c => c === params.get('tono')) ?? '';
  const filtered = matching.filter(p => !color || p.colors?.includes(color));
  const active = filtered.findIndex(p => p.id === params.get('proyecto'));
  const view = Number(params.get('foto')) - 1;
  const photo = Number.isInteger(view) && view > 0 && view <= (filtered[active]?.views?.length ?? 0) ? view : 0;
  const limit = Math.max(batch, Math.min(projects.length, parseInt(params.get('ver') ?? '') || batch), active + 1);
  const type = quoteType(category, topic);
  const quoteTypes = new Set(selected.map(p => quoteType(p.category, p.topics?.[0])));
  const savedType = quoteTypes.size === 1 ? [...quoteTypes][0] : '';
  useEffect(() => {
    const frame = requestAnimationFrame(() => requestQuote(type, ''));
    return () => cancelAnimationFrame(frame);
  }, [type]);

  function update(values: Record<string, string>, replace = false) {
    const url = new URL(window.location.href);
    url.hash = '';
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (replace) history.replaceState(null, '', url);
    else history.pushState(null, '', url);
  }

  function filter(values: Record<string, string>) {
    update({ tipo: '', tono: '', ver: '', proyecto: '', foto: '', ...values });
    top.current?.scrollIntoView({ block: 'start' });
  }

  const ideas = [...selected.map(p => p.title), ...materials.map(f => f.name)].join(', ');
  const reference = 'Mis referencias: ' + ideas;
  return (
    <div ref={top} style={{scrollMarginTop: 76}}>
      <section className="sticky top-16 z-20 border-b border-black/10 bg-white py-2 md:top-[72px]" aria-label="Filtrar proyectos">
        <div className="site-width flex flex-wrap items-center gap-2">
          <select className={selectClass + ' flex-1 md:flex-none'} aria-label="Categoría" value={category}
            onChange={e => filter({ categoria: e.target.value === 'todos' ? '' : e.target.value })}>
            <option value="todos">Categoría</option>
            {Object.entries(projectCategories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
          <button type="button" aria-pressed={saved} onClick={() => filter({ favoritos: saved ? '' : '1', categoria: '' })}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-walnut px-3 text-sm font-semibold aria-pressed:bg-walnut aria-pressed:text-white md:order-last md:ml-auto">
            <Heart size={17} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
            <span className="max-[390px]:sr-only">Favoritos</span> ({count})
          </button>
          <div className="flex w-full gap-2 md:contents">
            <select className={selectClass + ' flex-[1.6] md:max-w-60'} aria-label="Tipo de diseño" value={topic}
              onChange={e => filter({ tipo: e.target.value })}>
              <option value="">Diseño</option>
              {topics.map(t => <option key={t}>{t}</option>)}
            </select>
            <select className={selectClass + ' flex-1 md:max-w-48'} aria-label="Color predominante" value={color}
              onChange={e => filter({ tipo: topic, tono: e.target.value })}>
              <option value="">Tono</option>
              {colors.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </section>
      <section className="site-width pb-14 md:pb-20" aria-label="Proyectos">
        <div className="my-3 flex items-center justify-between gap-2">
          <p role="status" className="text-sm text-muted">{filtered.length} {filtered.length === 1 ? 'proyecto' : 'proyectos'}{saved && (filtered.length === 1 ? ' guardado' : ' guardados')}</p>
          {(category !== 'todos' || topic || color) && <button className="text-link" onClick={() => filter({categoria:''})}>Limpiar filtros</button>}
        </div>
        {saved && count > 0 && (
          <div className="mb-7 bg-paper p-5">
            <h2 className="font-display text-2xl">Mis ideas</h2>
            <p className="my-2 text-sm">La consulta incluirá todos tus favoritos, incluso si aplicas filtros. Se guardan en este navegador.</p>
            {materials.map(f => <div key={f.id} className="flex items-center gap-4"><span>{f.name}</span><SaveIdea id={f.id} label={f.name} /></div>)}
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              <a className="button-primary" href={whatsappLink('Hola, quisiera cotizar estas ideas. ' + reference)} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp</a>
              <button className="text-link" onClick={() => requestQuote(savedType, reference)}>Usar el formulario</button>
            </div>
          </div>
        )}
        {filtered.length ? (
          <ProjectGrid projects={filtered} gallery visible={limit} selected={active} photo={photo}
            navigate={(index, number) => update({
              proyecto: filtered[index]?.id ?? '', foto: number ? String(number + 1) : '',
              ver: limit > batch ? String(limit) : '',
            }, active !== -1)} />
        ) : (
          <p className="py-6">{saved ? 'Usa el corazón de cada proyecto para guardar tus ideas.' : 'No hay proyectos con estos filtros.'}</p>
        )}
        {filtered.length > limit && (
          <div className="mt-6 text-center">
            <a className="button-primary" href={'/galeria?' + new URLSearchParams({...Object.fromEntries(params), ver: String(limit + batch)})}
              onClick={e => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                update({ver: String(limit + batch)});
                requestAnimationFrame(() => document.querySelector<HTMLElement>('[data-card="' + limit + '"]')?.focus());
              }}>Ver más proyectos ({filtered.length - limit})</a>
          </div>
        )}
      </section>
    </div>
  );
}
