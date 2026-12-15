'use client';

import { useSyncExternalStore } from 'react';
import type { Project, ProjectCategory } from '@/data/projects';

const key = 'cm-ideas-v1';
let fallback: string | undefined;
function snapshot() {
  if (fallback !== undefined) return fallback;
  try { return localStorage.getItem(key) ?? ''; }
  catch { return ''; }
}
function subscribe(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener(key, update);
  };
}
function storeIdeas(ids: Set<string>) {
  fallback = [...ids].join('|');
  try { localStorage.setItem(key, fallback); fallback = undefined; } catch { /* Session only */ }
  window.dispatchEvent(new Event(key));
}

export function addIdeas(ids: string[]) {
  const current = new Set(snapshot().split('|').filter(Boolean));
  for (const id of ids) current.add(id);
  storeIdeas(current);
}

function toggle(id: string) {
  const current = new Set(snapshot().split('|').filter(Boolean));
  if (current.has(id)) current.delete(id);
  else current.add(id);
  storeIdeas(current);
}

export function useIdeas() {
  const ids = useSyncExternalStore(subscribe, snapshot, () => '').split('|').filter(Boolean);
  return { ids, toggle };
}

const types = {
  cocinas: 'Cocina residencial',
  closets: 'Clóset residencial',
  'centros-de-tv': 'Centro de entretenimiento',
  remodelaciones: 'Remodelación residencial',
};
export function quoteType(category: ProjectCategory | 'todos', topic?: string) {
  if (topic === 'Oficinas') return 'Panelados, oficinas o áreas corporativas';
  if (topic === 'Comercial') return 'Mobiliario comercial o empresarial';
  if (topic === 'Baños') return 'Mueble de baño';
  return category === 'todos' ? '' : types[category];
}

export function requestQuote(project: string, reference: string) {
  window.dispatchEvent(new CustomEvent('quote-project', { detail: { project, reference } }));
}

export function projectLink(project: Project, view = 0) {
  return '/galeria?proyecto=' + project.id + (view ? '&foto=' + (view + 1) : '');
}

