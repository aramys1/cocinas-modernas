'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { decodeDesign, designPath } from './project-designs';
import { whatsappLink } from './site-config';

export type Design = { code: string; name: string; lines: string[] };
type SavedDesign = Design & { preview: string };
const key = 'cm-designs-v1';
export const lastDesignKey = 'cm-last-design-v1';

function read() {
  try { return localStorage.getItem(key) ?? ''; }
  catch { return ''; }
}
function parse(raw: string): SavedDesign[] {
  if (!raw) return [];
  try {
    const items = JSON.parse(raw);
    return Array.isArray(items) ? items.filter(item =>
      typeof item?.code === 'string' && decodeDesign(item.code) &&
      typeof item.name === 'string' && Array.isArray(item.lines) &&
      item.lines.every((line: unknown) => typeof line === 'string') &&
      typeof item.preview === 'string' && item.preview.startsWith('data:image/jpeg;base64,')
    ) : [];
  } catch { return []; }
}
function subscribe(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener(key, update);
  };
}

export function useDesigns() {
  const raw = useSyncExternalStore(subscribe, read, () => '');
  return useMemo(() => parse(raw), [raw]);
}

function persist(items: SavedDesign[]) {
  localStorage.setItem(key, JSON.stringify(items));
  window.dispatchEvent(new Event(key));
}

export function saveDesign(design: Design, canvas: HTMLCanvasElement) {
  const thumbnail = document.createElement('canvas');
  thumbnail.width = 480;
  thumbnail.height = 300;
  thumbnail.getContext('2d')!.drawImage(canvas, 0, 0, 480, 300);
  const preview = thumbnail.toDataURL('image/jpeg', 0.8);
  const others = parse(read()).filter(saved => saved.code !== design.code);
  persist([{ ...design, preview }, ...others]);
}

export function removeDesign(code: string) {
  persist(parse(read()).filter(item => item.code !== code));
}

export function quoteDesign(design: Design, origin: string) {
  const text = ['Hola, quisiera cotizar este diseño de ' + design.name.toLowerCase() + '.',
    ...design.lines, origin + designPath(design.code)];
  return whatsappLink(text.join(' | '));
}
