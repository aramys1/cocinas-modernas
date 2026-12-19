import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import crypto from 'node:crypto';
import { test } from 'node:test';
import vm from 'node:vm';
import sharp from 'sharp';
import ts from 'typescript';

function load(relativePath, modules = {}, env = {}) {
  const source = readFileSync(
    new URL(`../${relativePath}`, import.meta.url),
    'utf8',
  );
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  }).outputText;
  const context = {
    exports: {},
    require: (name) => {
      if (!Object.hasOwn(modules, name))
        throw new Error(`Unexpected module: ${name}`);
      return modules[name];
    },
    process: { env },
    URL,
    Date,
    Buffer,
    Response,
    TextDecoder,
    console: { error() {} },
  };
  vm.runInNewContext(compiled, context, { filename: relativePath });
  return context.exports;
}

const contact = load('lib/contact.ts');
const sample = () => ({
  nombre: 'Persona de prueba',
  telefono: '+507 6000-0000',
  email: 'prueba@example.test',
  proyecto: 'Cocina residencial',
  ubicacion: 'Panamá Oeste',
  empresa: '',
  mensaje: 'Consulta de prueba del formulario.',
  website: '',
  formStartedAt: Date.now() - 5000,
});
function api({
  env = {
    NODE_ENV: 'production',
    RESEND_API_KEY: 'test-only',
    CONTACT_EMAIL: 'destino@example.test',
    RESEND_FROM_EMAIL: 'origen@example.test',
  },
  fail = false,
  requestOrigin = 'https://example.test',
} = {}) {
  const sent = [];
  const handler = load(
    'app/api/cotizacion/route.ts',
    {
      'next/server': { NextResponse: { json: Response.json } },
      'node:crypto': crypto,
      '@/lib/contact': contact,
      '@/lib/site-config': { siteUrl: 'https://example.test' },
      sharp,
      resend: {
        Resend: class {
          emails = {
            send: async (message) => {
              sent.push(message);
              return { error: fail ? { name: 'test_error' } : null };
            },
          };
        },
      },
    },
    env,
  ).POST;
  const post = (body, headers = {}) =>
    handler(
      new Request(requestOrigin + '/api/cotizacion', {
        method: 'POST',
        headers: {
          ...(body instanceof FormData ? {} : { 'content-type': 'application/json' }),
          origin: requestOrigin,
          ...headers,
        },
        body: typeof body === 'string' || body instanceof FormData ? body : JSON.stringify(body),
      }),
    );
  return { post, sent, handler };
}

test('valid quote uses configured sender, recipient, reply-to and escaped HTML', async () => {
  const { post, sent } = api();
  const response = await post({
    ...sample(),
    nombre: '  A & B  ',
    mensaje: 'Medida propuesta: 2 < 3 metros.',
  });
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].from, 'origen@example.test');
  assert.equal(sent[0].to, 'destino@example.test');
  assert.equal(sent[0].replyTo, 'prueba@example.test');
  assert.match(sent[0].html, /A &amp; B/);
  assert.match(sent[0].html, /2 &lt; 3/);
  assert.match(sent[0].text, /A & B/);
});

test('honeypot accepts silently without contacting provider', async () => {
  const { post, sent } = api();
  assert.equal((await post({ website: 'test' })).status, 200);
  assert.equal(sent.length, 0);
});

function photoRequest(content, type, fields = {}) {
  const form = new FormData();
  form.set('datos', JSON.stringify({ ...sample(), ...fields }));
  form.set('foto', new Blob([content], { type }), 'nombre-original');
  return form;
}

test('a single photo is resized, stripped and renamed before mocked email delivery', async () => {
  const { post, sent } = api();
  for (const format of ['jpeg', 'webp', 'png']) {
    const bytes = await sharp({ create: { width: 1800, height: 900, channels: 3, background: 'white' } })
      .withMetadata({ orientation: 6 })
      .toFormat(format)
      .toBuffer();
    const response = await post(photoRequest(bytes, 'image/' + format, {
      referencia: 'Cocina <gris>',
      detalles: 'Isla y gavetas',
    }));
    assert.equal(response.status, 200);
    const message = sent.at(-1);
    assert.match(message.html, /Cocina &lt;gris&gt;/);
    assert.match(message.text, /Isla y gavetas/);
    assert.equal(message.attachments.length, 1);
    const file = message.attachments[0];
    assert.equal(file.filename, 'espacio.jpg');
    const metadata = await sharp(file.content).metadata();
    assert.equal(metadata.format, 'jpeg');
    assert.equal(metadata.width, 800);
    assert.equal(metadata.height, 1600);
    assert.equal(metadata.exif, undefined);
    assert.equal(metadata.xmp, undefined);
  }
});

test('invalid, excessive, duplicate and mislabeled attachments never reach email', async () => {
  const { post, sent } = api();
  const duplicate = photoRequest('text', 'image/jpeg');
  duplicate.append('foto', 'second');
  const png = await sharp({ create: { width: 1, height: 1, channels: 3, background: 'white' } }).png().toBuffer();
  for (const body of [
    photoRequest('text', 'image/jpeg'),
    photoRequest(png, 'image/webp'),
    photoRequest(png.subarray(0, 12), 'image/png'),
    photoRequest('<svg/>', 'image/svg+xml'),
    photoRequest(Buffer.alloc(contact.photoByteLimit + 1), 'image/png'),
    photoRequest(png, 'image/png', { detalles: 'x'.repeat(401) }),
    duplicate,
  ]) {
    assert.equal((await post(body)).status, 400);
  }
  assert.equal((await post(photoRequest(Buffer.alloc(contact.photoByteLimit + 25_000), 'image/jpeg'))).status, 413);
  assert.equal(sent.length, 0);
});

test('malformed JSON and non-object bodies return validation errors', async () => {
  const { post, sent } = api();
  for (const body of ['{', 'null', '[]'])
    assert.equal((await post(body)).status, 400);
  assert.equal(sent.length, 0);
});

test('invalid, empty or too-fast form data never sends email', async () => {
  const { post, sent } = api();
  for (const fields of [
    { nombre: '' },
    { telefono: '-------' },
    { email: 'incorrecto' },
    { proyecto: 'no disponible' },
    { formStartedAt: Date.now() },
    { formStartedAt: '0' },
    { mensaje: 'corto' },
  ]) {
    assert.equal((await post({ ...sample(), ...fields })).status, 400);
  }
  assert.equal(sent.length, 0);
});

test('quote phone pattern and API count 7–15 digits independently of formatting', async () => {
  const { post, sent } = api();
  const phone = new RegExp('^' + contact.phonePattern + '$', 'v');
  for (const [telefono, valid] of [
    ['123-4567', true],
    ['+507 (6000) 0000', true],
    ['+123 456 789 012 345', true],
    ['123-456', false],
    ['1234567890123456', false],
    ['6000-0000 ext 3', false],
    ['1234567' + '.'.repeat(19), false],
  ]) {
    assert.equal(phone.test(telefono), valid);
    assert.equal((await post({ ...sample(), telefono })).status, valid ? 200 : 400);
  }
  assert.equal(sent.length, 3);
});

test('request size is bounded even without Content-Length', async () => {
  const { post, sent } = api();
  assert.equal(
    (await post({ ...sample(), mensaje: 'a'.repeat(21000) })).status,
    413,
  );
  assert.equal(sent.length, 0);
});

test('wrong content type and unrelated origin are rejected', async () => {
  const { post, sent } = api();
  assert.equal(
    (await post(sample(), { 'content-type': 'text/plain' })).status,
    415,
  );
  assert.equal(
    (await post(sample(), { origin: 'https://other.example.test' })).status,
    403,
  );
  assert.equal(sent.length, 0);
});

test('quotes require the public origin independently of the proxy host and reject cross-site requests', async () => {
  const { post, sent, handler } = api({ requestOrigin: 'https://internal.example.test' });
  assert.equal((await post(sample())).status, 403);
  const request = new Request('https://example.test/api/cotizacion', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(sample()),
  });
  assert.equal((await handler(request)).status, 403);
  const origin = 'https://example.test';
  assert.equal((await post(sample(), { origin, 'sec-fetch-site': 'cross-site' })).status, 403);
  assert.equal(sent.length, 0);
  assert.equal((await post(sample(), { origin, 'sec-fetch-site': 'same-origin' })).status, 200);
  assert.equal(sent.length, 1);
});

test('single-line fields and reply-to reject controls and ambiguous mailboxes', async () => {
  const { post, sent } = api();
  for (const field of ['nombre', 'telefono', 'ubicacion', 'empresa', 'proyecto', 'detalles']) {
    assert.equal((await post({ ...sample(), [field]: (sample()[field] || 'Texto') + '\r\n' })).status, 400);
  }
  for (const email of ['a@b.test,extra', '<a@b.test>', 'a@b..test', 'a\u0000@b.test', 'a@b.test\r\n', ['a@b.test']]) {
    assert.equal((await post({ ...sample(), email })).status, 400);
  }
  assert.equal(sent.length, 0);
  const quote = { ...sample(), email: 'nombre.apellido+obra@sub.example.test', referencia: 'Cocina\nGalería' };
  assert.equal((await post(quote)).status, 200);
  assert.equal(sent[0].replyTo, quote.email);
});

test('quote limits cover repeated contacts before photo processing and reset after a minute', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const { post, sent } = api();
  for (let n = 0; n < 5; n++) assert.equal((await post(sample())).status, 200);
  const limited = await post(photoRequest('not an image', 'image/jpeg', { telefono: '60000000' }));
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('retry-after'), '60');
  assert.equal(sent.length, 5);
  assert.equal((await post({ ...sample(), telefono: '6000-0001' })).status, 200);
  t.mock.timers.tick(60_000);
  assert.equal((await post(sample())).status, 200);
});

test('the per-instance quote budget remains bounded with different contacts', async () => {
  const { post, sent } = api();
  for (let n = 0; n < 30; n++) {
    assert.equal((await post({ ...sample(), telefono: String(60000000 + n) })).status, 200);
  }
  assert.equal((await post({ ...sample(), telefono: '61111111' })).status, 429);
  assert.equal(sent.length, 30);
});

test('production requires all private mail settings', async () => {
  for (const key of ['RESEND_API_KEY', 'CONTACT_EMAIL', 'RESEND_FROM_EMAIL']) {
    const env = {
      NODE_ENV: 'production',
      RESEND_API_KEY: 'test-only',
      CONTACT_EMAIL: 'destino@example.test',
      RESEND_FROM_EMAIL: 'origen@example.test',
      [key]: '',
    };
    const { post, sent } = api({ env });
    assert.equal((await post(sample())).status, 503);
    assert.equal(sent.length, 0);
  }
});

test('provider failures do not report false success or expose provider details', async () => {
  const { post } = api({ fail: true });
  const response = await post(sample());
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /test_error/);
});

test('preview has noindex policy, blocked robots and no advertised localhost sitemap', () => {
  const config = load('lib/site-config.ts');
  const robots = load('app/robots.ts', {
    '@/lib/site-config': config,
  }).default();
  const sitemap = load('app/sitemap.ts', {
    '@/lib/site-config': config,
    '@/data/cases': load('data/cases.ts'),
    '@/data/projects': load('data/projects.ts'),
  }).default();
  const metadata = load('lib/seo.ts', { './site-config': config }).pageMetadata(
    'Prueba',
    'Descripción',
    '/galeria',
  );
  assert.equal(config.isPublicSite, false);
  assert.equal(robots.rules.disallow, '/');
  assert.equal(sitemap.length, 0);
  assert.equal(metadata.robots.index, false);
});

test('configured domain generates canonical URLs, OG and sitemap for all pages', () => {
  const config = load(
    'lib/site-config.ts',
    {},
    { NEXT_PUBLIC_SITE_URL: 'https://example.test' },
  );
  const sitemap = load('app/sitemap.ts', {
    '@/lib/site-config': config,
    '@/data/cases': load('data/cases.ts'),
    '@/data/projects': load('data/projects.ts'),
  }).default();
  const metadata = load('lib/seo.ts', { './site-config': config }).pageMetadata(
    'Prueba',
    'Descripción',
    '/closets',
  );
  const { projectCases } = load('data/cases.ts');
  const kitchen = sitemap.find(page => page.url.endsWith('/proyectos/cocina-gris-torre-lateral'));
  for (const suffix of ['', '/ciudad-de-panama', '/panama-oeste', '/colon']) {
    assert.ok(sitemap.some(item => item.url === 'https://example.test/muebles-a-medida' + suffix));
  }
  assert.equal(config.areaFor('Costa Abajo, Colón')?.slug, 'colon');
  assert.equal(config.areaFor('Avenida Balboa, Ciudad de Panamá')?.slug, 'ciudad-de-panama');
  assert.equal(config.areaFor('Arraiján, Panamá Oeste')?.slug, 'panama-oeste');
  assert.equal(config.areaFor('Villa Lucre'), undefined);
  assert.ok(kitchen.images.includes('https://example.test/proyectos/cocina-gris-torre-lateral.webp'));
  const { publishedProjects } = load('data/projects.ts');
  const { finishes } = load('data/finishes.ts');
  assert.equal(new Set(sitemap.map(item => item.url)).size, config.sitePaths.length + projectCases.length);
  for (const entry of projectCases) {
    assert.ok(publishedProjects.some(p => p.id === entry.id), entry.id);
    assert.ok(sitemap.some(item => item.url === 'https://example.test/proyectos/' + entry.id));
    for (const id of entry.finishIds) assert.ok(finishes.some(f => f.id === id), id);
  }
  assert.ok(
    sitemap.every(({ url }) => url.startsWith('https://example.test/')),
  );
  assert.equal(metadata.alternates.canonical, 'https://example.test/closets');
  assert.equal(metadata.openGraph.url, 'https://example.test/closets');
  assert.equal(
    metadata.openGraph.images[0].url,
    'https://example.test/cocina-gris-hero.png',
  );
  assert.equal(metadata.robots.index, true);
});

test('simulator links reproduce finishes and reject unknown materials or invalid settings', () => {
  const simulator = load('lib/project-designs.ts', {
    '@/data/finishes': load('data/finishes.ts'),
  });
  const { projectCases } = load('data/cases.ts');
  for (const entry of projectCases) {
    const path = simulator.simulatorLink(entry.id);
    if (!path) continue;
    const code = path.split('#d=')[1];
    const { model, settings } = simulator.decodeDesign(code);
    assert.equal(simulator.encodeDesign(model, settings), code);
    for (const id of entry.finishIds.filter(id => id !== 'led')) {
      assert.ok(settings.materials.includes(id), entry.id);
    }
  }
  const original = simulator.defaults(1);
  Object.assign(original, {
    cover: true, paint: 'Verde salvia', light: 'Fría', hood: 'ebony',
    size: 'Grande', metal: 'gold', layout: simulator.layouts[1], style: 'Perfil',
  });
  const code = simulator.encodeDesign(1, original);
  assert.deepEqual(simulator.decodeDesign(code).settings, original);
  assert.equal(simulator.decodeDesign(code.replace('garden-oak', 'granito')), undefined);
  assert.equal(simulator.decodeDesign(code + '0'), undefined);
  assert.equal(simulator.decodeDesign('v1.99.invalid'), undefined);
});

test('site URL rejects paths and credentials', () => {
  for (const value of [
    'https://example.test/path',
    'https://user@example.test',
    'ftp://example.test',
  ])
    assert.throws(() =>
      load('lib/site-config.ts', {}, { NEXT_PUBLIC_SITE_URL: value }),
    );
});

test('gallery accepts existing links with accents and uses stable category slugs', () => {
  const data = load('data/projects.ts');
  assert.equal(data.parseCategory('Clósets'), 'closets');
  assert.equal(data.parseCategory('Centros de TV'), 'centros-de-tv');
  assert.equal(data.parseCategory('Baños'), 'todos');
  assert.equal(data.parseCategory(null), 'todos');
  assert.ok(
    data
      .serviceProjects('cocinas')
      .every(
        (project) =>
          project.category === 'cocinas' && project.published !== false,
      ),
  );
});
import React from 'react';
import * as jsx from 'react/jsx-runtime';
import { renderToStaticMarkup } from 'react-dom/server';

function lightbox(project) {
  const data = load('data/projects.ts');
  const config = load('lib/site-config.ts');
  const icon = () => React.createElement('span', { 'aria-hidden': true });
  const ImageLightbox = load('components/ImageLightbox.tsx', {
    react: React,
    'react/jsx-runtime': jsx,
    'next/image': ({ src, alt }) => React.createElement('img', { src, alt }),
    'lucide-react': Object.fromEntries(
      ['X', 'ChevronLeft', 'ChevronRight', 'ZoomIn', 'ZoomOut', 'Phone'].map(
        (name) => [name, icon],
      ),
    ),
    'react-icons/fa': { FaWhatsapp: icon },
    './Modal': ({ children }) => React.createElement('div', null, children),
    '@/data/projects': data,
    '@/lib/site-config': config,
  }).default;
  return renderToStaticMarkup(
    React.createElement(ImageLightbox, {
      projects: [project],
      currentIndex: 0,
      onClose() {},
      onChange() {},
    }),
  );
}
const baseProject = {
  id: 'test',
  title: 'Proyecto de prueba',
  category: 'cocinas',
  image: '/cocina-gris.png',
};

test('lightbox omits empty sections and falls back to title for alt text', () => {
  const html = lightbox(baseProject);
  assert.doesNotMatch(
    html,
    /Sobre el proyecto|Ubicación|Tipo de proyecto|Duración \/ instalación/,
  );
  assert.match(html, /alt="Proyecto de prueba"/);
  assert.match(html, /Cotizar un proyecto similar/);
});

test('lightbox renders supplied details without filling in missing fields', () => {
  const html = lightbox({
    ...baseProject,
    description: 'Descripción de prueba',
    location: 'Panamá Oeste',
    projectType: 'Tipo de prueba',
    duration: 'Duración de prueba',
    alt: 'Imagen de prueba',
  });
  for (const value of [
    'Sobre el proyecto',
    'Descripción de prueba',
    'Panamá Oeste',
    'Tipo de prueba',
    'Duración de prueba',
    'Imagen de prueba',
  ])
    assert.ok(html.includes(value));
  const partial = lightbox({ ...baseProject, location: 'Panamá Oeste' });
  assert.match(partial, /Ubicación/);
  assert.doesNotMatch(
    partial,
    /Tipo de proyecto|Duración \/ instalación|Sobre el proyecto/,
  );
});
