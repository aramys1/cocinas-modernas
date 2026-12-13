import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { projects } from './catalog.mjs';

const source = 'imagenes-originales';
const destination = 'public/proyectos';
const manifest = 'inventario-fotos.json';
const entries = JSON.parse(await fs.readFile(manifest, 'utf8'));
const digest = data => createHash('sha256').update(data).digest('hex');
const names = new Set(entries.map(entry => entry.original));
const files = new Set();
await fs.mkdir(destination, { recursive: true });

// New files are private by default. Only reviewed entries with a filename are exported.
for (const file of (await fs.readdir(source, { recursive: true })).sort()) {
  const original = file.split(path.sep).join('/');
  if (!names.has(original) && /\.(webp|avif|jpe?g|png)$/i.test(original))
    entries.push({ original, estado: 'pendiente' });
}

// Lift dark midtones with one gain per pixel to retain channel ratios and highlights.
async function liftShadows(input, amount) {
  const { data, info } = await input.toColourspace('srgb').removeAlpha()
    .raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    const peak = Math.max(data[i], data[i + 1], data[i + 2]);
    const gain = 1 + (amount / 100) * (1 - peak / 255);
    for (let j = i; j < i + 3; j++) data[j] = Math.round(data[j] * gain);
  }
  if (info.channels !== 3) throw Error('Se esperaba una fotografía RGB');
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } });
}

// Masks use coordinates on a 600 px wide preview of the oriented, uncropped photo.
// Diffuse printed portraits. For a reflection interpolate between clean strips
// above and below the obstruction, keeping the circular frame untouched.
async function maskDetails(input, width, masks) {
  const source = await input.png().toBuffer();
  const px = value => Math.round(value * width / 600);
  const layers = await Promise.all(masks.map(async ([x, y, w, h, mirror]) => {
    const left = px(x), top = px(y);
    const area = { left, top, width: px(w), height: px(h) };
    const patch = sharp(source).extract(area);
    if (!mirror) {
      patch.blur(Math.min(area.width, area.height) * 0.36);
      return { left, top, input: await patch.png().toBuffer() };
    }
    const { data, info } = await patch.removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const [cx, cy, radius] = mirror === 'plano' ? [] : mirror.map(px);
    for (let row = 0; row < info.height; row++) {
      const t = row / (info.height - 1);
      for (let col = 0; col < info.width; col++) {
        const edge = radius ? radius - Math.hypot(left + col - cx, top + row - cy) : Infinity;
        if (edge < 0) continue;
        const sample = radius ? Math.min(col, px(w - 20)) : col;
        const mix = radius ? Math.min(1, col / px(10), edge / px(4)) : 1;
        for (let c = 0; c < 3; c++) {
          const i = (row * info.width + col) * 3 + c;
          const start = data[sample * 3 + c];
          const end = data[((info.height - 1) * info.width + sample) * 3 + c];
          data[i] = Math.round(data[i] * (1 - mix) + (start * (1 - t) + end * t) * mix);
        }
      }
    }
    return { left, top, input: data, raw: info };
  }));
  return sharp(await sharp(source).composite(layers).png().toBuffer());
}

for (const entry of entries) {
  if (!names.has(entry.original) || entry.archivo) {
    const input = path.resolve(source, entry.original);
    if (!input.startsWith(path.resolve(source) + path.sep)) throw Error(entry.original);
    const buffer = await fs.readFile(input);
    const meta = await sharp(buffer).metadata();
    entry.formato = meta.format;
    const { width, height } = meta.autoOrient;
    entry.orientacion = width === height ? 'cuadrada' : width > height ? 'horizontal' : 'vertical';
    entry.dimensiones = [meta.width, meta.height];
    entry.bytes = buffer.length;
    if (!entry.archivo) continue;

    const { archivo, sombras = 0, recorte, nitidez, mascaras } = entry;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*\.webp$/.test(archivo) || files.has(archivo))
      throw Error(archivo);
    files.add(archivo);
    const url = '/proyectos/' + archivo;
    const project = projects.find(p => p.published !== false &&
      (p.image === url || p.views?.some(v => v.image === url)));
    if (!project) throw Error('Falta el proyecto para ' + archivo);
    const main = entry.ubicacion?.some(place => place.endsWith('portada'));
    const limit = main ? 1920 : 1600;
    const quality = nitidez ? 88 : main ? 86 : project.serviceFeatured ? 84 : 82;
    const target = path.join(destination, archivo);
    const signature = digest(JSON.stringify([digest(buffer), sombras, recorte, limit, quality, sharp.versions.sharp, 1,
      ...(nitidez || mascaras ? [nitidez, mascaras, mascaras ? 3 : 1] : []),
    ]));
    const alt = project.image === url ? project.alt : project.views.find(v => v.image === url).alt;
    Object.assign(entry, {
      categoria: project.category, proyecto: project.id, alt,
      descripcion: project.description, estado: 'integrada',
    });
    if (entry.firma === signature && !process.argv.includes('--force')) {
      const previous = await fs.readFile(target).catch(error => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (previous && digest(previous) === entry.sha256) continue;
    }
    let pipeline = sharp(buffer).autoOrient();
    if (mascaras) pipeline = await maskDetails(pipeline, width, mascaras);
    if (recorte) pipeline = pipeline.extract(recorte);
    pipeline = pipeline.resize(limit, limit, { fit: 'inside', withoutEnlargement: true });
    if (sombras) pipeline = await liftShadows(pipeline, sombras);
    if (nitidez) pipeline = pipeline.sharpen({ sigma: nitidez, m1: 0.25, m2: 1.25 });
    let output = await pipeline.webp({ quality, effort: 5 }).toBuffer();
    // Keep a smaller, already clean WebP without another lossy generation.
    const preserve = meta.format === 'webp' && !recorte && !sombras && !nitidez && !mascaras &&
      !meta.exif && !meta.icc && !meta.xmp && !meta.iptc && !meta.orientation &&
      Math.max(meta.width, meta.height) <= limit && buffer.length <= output.length;
    if (preserve) output = buffer;
    const final = await sharp(output).metadata();
    if (final.exif || final.xmp || final.iptc || final.icc) throw Error(archivo);
    await fs.writeFile(target, output);
    Object.assign(entry, {
      firma: signature, sha256: digest(output),
      orientacionCorregida: (meta.orientation ?? 1) !== 1,
      calidadWebP: preserve ? 'original' : quality,
      dimensionesFinales: [final.width, final.height], bytesFinales: output.length,
    });
  }
}
await fs.writeFile(manifest, JSON.stringify(entries, null, 2) + '\n');
const selected = entries.filter(e => e.archivo);
const sum = key => selected.reduce((total, e) => total + e[key], 0);
console.log({ total: entries.length, selected: selected.length,
  corrected: selected.filter(e => e.sombras || e.recorte || e.nitidez || e.mascaras || e.orientacionCorregida).length,
  preserved: selected.filter(e => e.calidadWebP === 'original').length,
  original: sum('bytes'), optimized: sum('bytesFinales') });
