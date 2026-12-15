import { finishes } from '@/data/finishes';

export const models = ['Cocina recta', 'Cocina en L', 'Clóset', 'Clóset de dos torres'];
export const layouts = ['Todos horizontales', 'Puertas verticales y gavetas horizontales'];
export const paints = {
  Original: '#e9e2d7', Blanco: '#fcfcfa', Arena: '#cfb797', Gris: '#aaaead',
  'Verde salvia': '#96a28c', 'Azul humo': '#8195a4', Terracota: '#bf8069', Grafito: '#48474a',
};
const materials = [
  ['garden-oak', 'taupe', 'cuarzo-blanco'],
  ['garden-oak', 'gris-suave', 'cuarzo-blanco'],
  ['chiavenna-nogal'], ['olmo-alaska'],
];

export function defaults(index: number) {
  return {
    materials: materials[index].slice(),
    style: index < 2 ? 'Sin tiradores' : 'Barra',
    size: 'Mediano', metal: index === 2 ? 'gold' : 'ebony', layout: layouts[0],
    light: 'Cálida', paint: 'Original', cover: false,
    sink: 'silver', stove: 'ebony', hood: 'silver',
  };
}
type Settings = ReturnType<typeof defaults>;
const equipment = ['silver', 'ebony'];
// Version 1 URLs store finish IDs and ordered option indexes. Append new values at the end.
const options = {
  style: ['Sin tiradores', 'Barra', 'Perfil', 'Pomo'],
  size: ['Pequeño', 'Mediano', 'Grande'],
  metal: ['silver', 'gold', 'ebony'],
  layout: layouts,
  light: ['Apagada', 'Cálida', 'Fría'],
  paint: Object.keys(paints),
  sink: equipment, stove: equipment, hood: equipment,
};
const keys = Object.keys(options) as (keyof typeof options)[];
export function encodeDesign(model: number, settings: Settings) {
  const indices = keys.map(key => options[key].indexOf(settings[key]));
  return ['v1', model, ...settings.materials, indices.join('') + Number(settings.cover)].join('.');
}

export function decodeDesign(code: string | null) {
  if (!code || code.length > 180) return;
  const [version, template, ...ids] = code.split('.');
  const model = Number(template);
  if (version !== 'v1' || !/^[0-3]$/.test(template)) return;
  const settings = defaults(model);
  const flags = ids.pop();
  if (!flags || flags.length !== keys.length + 1 || !/^\d+[01]$/.test(flags)) return;
  if (ids.length !== settings.materials.length) return;
  for (const [i, id] of ids.entries()) {
    const group = i === 2 ? 'Sobres' : 'Colores de tableros';
    if (i !== 2 && ['black', 'blue'].includes(id)) continue;
    if (id === 'cuarzo' || !finishes.some(f => f.id === id && f.group === group)) return;
  }
  for (const [i, key] of keys.entries()) {
    const value = options[key][Number(flags[i])];
    if (!value) return;
    settings[key] = value;
  }
  settings.cover = flags.endsWith('1');
  settings.materials = ids;
  return { model, settings };
}

export function designPath(code: string) {
  return '/simulador#d=' + code;
}

// Apply documented finishes to the closest standard template.
const examples: Record<string, [number, string[], Partial<Settings>?]> = {
  'cocina-gris-torre-lateral': [1, ['garden-oak','gris-suave','cuarzo-blanco']],
  'cocina-gris-gavetas-veteadas': [1, ['taupe','cenizo','cuarzo-blanco'], {light:'Apagada'}],
  'cocina-isla-ventana-gabinetes-veteados': [1, ['garden-oak','taupe','cuarzo-blanco']],
  'cocina-barra-lamparas-colgantes': [0, ['garden-oak','taupe','cuarzo-blanco']],
  'cocina-fregador-persiana': [1, ['taupe','taupe','cuarzo-blanco'], {sink:'ebony'}],
  'cocina-lineal-sobre-gris': [0, ['olmo-alaska','olmo-alaska','cuarzo-gris'], {light:'Apagada'}],
  'cocina-lineal-fregador-negro': [0, ['chiavenna-nogal','chiavenna-nogal','granito'], {sink:'ebony',light:'Apagada'}],
  'cocina-pasaplatos-gabinetes-vidriados': [0, ['taupe','taupe','cuarzo-blanco']],
  'cocina-gris': [0, ['grafito','grafito','cuarzo-negro']],
  'closet-gris-gavetas-interiores': [3, ['gris-suave'], {style:'Sin tiradores'}],
  'closet-claro-tiradores-oscuros': [2, ['garden-oak'], {metal:'ebony'}],
};
export function simulatorLink(id: string) {
  const example = examples[id];
  if (!example) return;
  const [model, materials, extra] = example;
  return designPath(encodeDesign(model, { ...defaults(model), ...extra, materials }));
}
