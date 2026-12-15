'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Heart, SlidersHorizontal } from 'lucide-react';
import { parseCategory, projectCategories, type Project } from '@/data/projects';
import { finishes } from '@/data/finishes';
import { quoteType, requestQuote, useIdeas } from '@/lib/ideas';
import { useDesigns } from '@/lib/designs';
import ProjectGrid from './ProjectGrid';
import IdeaCollection from './IdeaCollection';
import SavedDesigns from './SavedDesigns';

const selectClass = 'min-h-11 min-w-0 rounded-md border border-[#b8ada1] bg-white px-2 text-base';
const batch = 12;
function options(projects: Project[], field: 'topics' | 'colors') {
  return [...new Set(projects.flatMap(p => p[field] ?? []))];
}

type GalleryFilter = {
  key: string;
  label: string;
  options: { id: string; name: string }[];
  matches: (project: Project, value: string) => boolean;
};

const filters: GalleryFilter[] = [
  {
    key: 'tablero',
    label: 'Color de tablero',
    options: finishes.filter(item => item.group === 'Colores de tableros'),
    matches: (project, id) => !!project.finishIds?.includes(id),
  },
  {
    key: 'sobre',
    label: 'Sobre',
    options: finishes.filter(item => item.group === 'Sobres'),
    matches: (project, id) => !!project.finishIds?.some(finish =>
      finish === id || (id === 'cuarzo' && finish.startsWith('cuarzo-'))),
  },
  {
    key: 'tiradores',
    label: 'Tiradores',
    options: [{ id: 'con', name: 'Con tiradores' }, { id: 'sin', name: 'Sin tiradores visibles' }],
    matches: (project, value) => project.handles === value,
  },
  {
    key: 'luz',
    label: 'Iluminación',
    options: [{ id: 'calida', name: 'Cálida' }, { id: 'fria', name: 'Fría' }],
    matches: (project, value) => project.lightTone === value,
  },
  {
    key: 'contenido',
    label: 'Contenido',
    options: [{ id: 'render', name: 'Con render' }, { id: 'video', name: 'Con video' }],
    matches: (project, value) => !!project.views?.some(view =>
      value === 'video' ? view.video : view.label === 'Render'),
  },
];
const resetFilters = Object.fromEntries(filters.map(({ key }) => [key, '']));

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const params = useSearchParams();
  const { ids } = useIdeas();
  const designs = useDesigns();
  const top = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const category = parseCategory(params.get('categoria'));
  const sharedIds = params.get('ideas');
  const shared = sharedIds !== null;
  const saved = !shared && params.get('favoritos') === '1';
  const collection = saved || shared;
  const savedIds = new Set(ids);
  const selection = shared ? new Set(sharedIds.split(',')) : savedIds;
  const selected = projects.filter(p => selection.has(p.id));
  const materials = finishes.filter(f => selection.has(f.id));
  const count = selected.length + materials.length;
  const savedCount = designs.length + (shared ? [...projects, ...finishes].filter(item => savedIds.has(item.id)).length : count);
  const base = (collection ? selected : projects).filter(p => category === 'todos' || p.category === category);
  const topics = options(base, 'topics');
  const topic = topics.find(t => t === params.get('tipo')) ?? '';
  const matching = base.filter(p => !topic || p.topics?.includes(topic));
  const colors = options(matching, 'colors');
  const color = colors.find(c => c === params.get('tono')) ?? '';
  const candidates = matching.filter(p => !color || p.colors?.includes(color));
  const fields = filters.map(field => {
    const choices = field.options.filter(option => projects.some(project => field.matches(project, option.id)));
    const value = choices.find(option => option.id === params.get(field.key))?.id ?? '';
    return { ...field, choices, value };
  });
  const selectedFields = fields.filter(field => field.value);
  const filtered = candidates.filter(project => selectedFields.every(field => field.matches(project, field.value)));
  const active = filtered.findIndex(p => p.id === params.get('proyecto'));
  const view = Number(params.get('foto')) - 1;
  const photo = Number.isInteger(view) && view > 0 && view <= (filtered[active]?.views?.length ?? 0) ? view : 0;
  const limit = Math.max(batch, Math.min(projects.length, parseInt(params.get('ver') ?? '') || batch), active + 1);
  const type = quoteType(category, topic);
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
    update({ tipo: '', tono: '', ver: '', proyecto: '', foto: '', ...('favoritos' in values && resetFilters), ...values });
    const anchor = 'favoritos' in values ? top : grid;
    anchor.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <div ref={top} style={{scrollMarginTop: 76}}>
      <header className="site-width pt-24 pb-5 md:pt-32 md:pb-8">
        <h1 className="page-title">
          {shared ? 'Ideas compartidas' : saved ? 'Mis favoritos' : 'Galería de proyectos'}
        </h1>
        {!collection && (
          <p className="mt-3 text-muted sm:text-lg">
            Abre un proyecto o guarda tus favoritos para cotizarlos juntos.
          </p>
        )}
      </header>
      {collection && (
        <div className="site-width">
          <button type="button" className="text-link" onClick={() => filter({ favoritos: '', ideas: '', categoria: '' })}>← Ver toda la galería</button>
          {saved && <SavedDesigns />}
          {count ? (
            <IdeaCollection projects={selected} materials={materials} shared={shared} savedIds={savedIds} />
          ) : (shared || !designs.length) && (
            <div className="py-6">
              {shared && <h2 className="font-display text-2xl font-semibold">Selección no disponible</h2>}
              <p className="my-3">{shared ? 'Este enlace ya no contiene referencias disponibles.' : 'Usa el corazón de cada proyecto o acabado para guardarlo aquí.'}</p>
              <Link className="text-link" href="/materiales">Explorar materiales</Link>
            </div>
          )}
          {!!selected.length && <h2 className="mt-4 font-display text-xl font-semibold">{shared ? 'Proyectos compartidos' : 'Proyectos favoritos'}</h2>}
        </div>
      )}
      {(!collection || !!selected.length) && <div ref={grid} style={{ scrollMarginTop: 76 }}>
        <section className="sticky top-16 z-20 border-b border-black/10 bg-white py-2 md:top-[72px]" aria-label="Filtrar proyectos">
          <div className="site-width flex flex-wrap items-center gap-2">
            <select className={selectClass + ' flex-1 md:flex-none'} aria-label="Categoría" value={category}
              onChange={e => filter({ categoria: e.target.value === 'todos' ? '' : e.target.value })}>
              <option value="todos">Categoría</option>
              {Object.entries(projectCategories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
            <button type="button" aria-pressed={saved} onClick={() => filter({ favoritos: saved ? '' : '1', ideas: '', categoria: '' })}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-walnut px-3 text-sm font-semibold aria-pressed:bg-walnut aria-pressed:text-white md:order-last md:ml-auto">
              <Heart size={17} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
              <span className="max-[390px]:sr-only">Favoritos</span> ({savedCount})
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
          <div className="my-2 flex flex-wrap items-center justify-between gap-x-3">
            <p role="status" className="text-sm text-muted">{filtered.length} {filtered.length === 1 ? 'proyecto' : 'proyectos'}{saved && (filtered.length === 1 ? ' guardado' : ' guardados')}</p>
            {(category !== 'todos' || topic || color || selectedFields.length > 0) && <button type="button" className="text-link" onClick={() => filter({ ...resetFilters, categoria: '' })}>Limpiar filtros</button>}
          </div>
          <details className="mb-5 border-y border-walnut/20">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 py-2 text-sm text-walnut">
              <SlidersHorizontal aria-hidden="true" size={17} className="shrink-0" />
              <span className="shrink-0 font-semibold">Más filtros</span>
              {!!selectedFields.length && (
                <span className="text-muted">
                  {selectedFields.map(field => field.choices.find(option => option.id === field.value)?.name).join(' · ')}
                </span>
              )}
            </summary>
            <div className="grid grid-cols-2 gap-3 pb-4 sm:grid-cols-3 lg:grid-cols-5">
              {fields.map(field => (
                <label key={field.key} className={`grid min-w-0 gap-1 text-sm font-medium ${field.key === 'luz' || field.key === 'contenido' ? '' : 'max-[419px]:col-span-2'}`}>
                  {field.label}
                  <select className={selectClass + ' w-full font-normal'} value={field.value}
                    onChange={event => update({ ver: '', proyecto: '', foto: '', [field.key]: event.target.value })}>
                    <option value="">Cualquiera</option>
                    {field.choices.map(option => (
                      <option key={option.id} value={option.id}
                        disabled={!candidates.some(project => field.matches(project, option.id) &&
                          selectedFields.every(other => other.key === field.key || other.matches(project, other.value)))}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </details>
          {filtered.length ? (
            <ProjectGrid projects={filtered} gallery visible={limit} selected={active} photo={photo}
              navigate={(index, number) => update({
                proyecto: filtered[index]?.id ?? '', foto: number ? String(number + 1) : '',
                ver: limit > batch ? String(limit) : '',
              }, active !== -1)} />
          ) : (
            <p className="py-6">No hay proyectos con estos filtros.</p>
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
      </div>}
    </div>
  );
}
