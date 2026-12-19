import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import sharp from 'sharp';
import JsonLd from '@/components/JsonLd';
import SaveIdea from '@/components/SaveIdea';
import { projectCases } from '@/data/cases';
import { finishes } from '@/data/finishes';
import { projectCategories, projectPhoto, type Project } from '@/data/projects';
import { organization, pageMetadata } from '@/lib/seo';
import { simulatorLink } from '@/lib/project-designs';
import { absoluteUrl, areaFor, whatsappLink } from '@/lib/site-config';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectCases.map(entry => ({ slug: entry.id }));
}

async function getCase({ params }: Props) {
  const { slug } = await params;
  const entry = projectCases.find(item => item.id === slug);
  if (!entry) notFound();
  return { entry, project: projectPhoto(slug), path: '/proyectos/' + slug };
}

export async function generateMetadata(props: Props) {
  const { entry, project, path } = await getCase(props);
  const title = entry.seoTitle ?? entry.title + ' en ' + entry.location;
  return pageMetadata(title, entry.summary, path, project.image, project.alt);
}

function projectService(project: Project) {
  if (project.topics?.includes('Baños')) return { label: 'Muebles de baño', path: '/muebles-de-bano' };
  if (project.topics?.includes('Oficinas')) return { label: 'Muebles de oficina', path: '/muebles-de-oficina' };
  if (project.topics?.includes('Comercial')) return { label: 'Mobiliario comercial', path: '/mobiliario-comercial' };
  return { label: projectCategories[project.category], path: '/' + project.category };
}

export default async function ProjectPage(props: Props) {
  const { entry, project, path } = await getCase(props);
  const { width, height } = await sharp('public' + project.image).metadata();
  const url = absoluteUrl(path);
  const service = projectService(project);
  const gallery = '/galeria?proyecto=' + project.id;
  const simulation = simulatorLink(project.id);
  const samples = finishes.filter(finish => entry.finishIds.includes(finish.id));
  const related = projectCases.filter(item => item.id !== entry.id &&
    projectService(projectPhoto(item.id)).path === service.path)
    .sort((a, b) => Number(b.location === entry.location) - Number(a.location === entry.location) ||
      Number(projectPhoto(b.id).topics?.[0] === project.topics?.[0]) -
      Number(projectPhoto(a.id).topics?.[0] === project.topics?.[0])).slice(0, 3);
  const views = (project.views ?? []).map((view, index) => ({ ...view, number: index + 2 }));
  const sequence = ['Antes', 'Render', 'Montaje', 'Desde la entrada', 'Fregador', 'Video'];
  views.sort((a, b) => sequence.indexOf(a.label ?? '') - sequence.indexOf(b.label ?? ''));
  const area = areaFor(entry.location);
  const location = {
    '@type': 'Place', name: entry.location,
    containedInPlace: { '@type': 'Country', name: 'Panamá' },
  };
  const photos = [project, ...views.filter(view => !view.video)];
  const crumbs = [
    ['Inicio', '/'], [service.label, service.path], [entry.title, path],
  ];

  return (
    <main id="contenido" tabIndex={-1} className="site-width pb-16 pt-24">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [{
          '@type': 'CreativeWork', '@id': url + '#proyecto', name: entry.title, url,
          description: entry.summary, inLanguage: 'es-PA',
          about: { '@id': absoluteUrl(service.path + '#service'), name: service.label },
          image: photos.map(photo => ({
            '@type': 'ImageObject',
            contentUrl: absoluteUrl(photo.image),
            caption: photo.alt,
            contentLocation: location,
          })),
          creator: { '@id': organization['@id'] },
          contentLocation: location,
        }, {
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map(([name, href], index) => ({
            '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(href),
          })),
        }],
      }} />
      <nav aria-label="Ruta de navegación" className="mb-4 flex flex-wrap items-center gap-x-3 text-sm text-muted">
        <Link className="text-link" href="/">Inicio</Link> /
        <Link className="text-link" href={service.path}>{service.label}</Link>
        <span className="hidden sm:inline" aria-current="page">/ {entry.title}</span>
      </nav>
      <article>
        <header className="grid items-center gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <div className="lg:col-start-2 lg:row-start-1">
            <p className="mb-3 font-semibold text-brass">
              {area ? <Link className="underline underline-offset-4" href={'/muebles-a-medida/' + area.slug}>{entry.location}</Link> : entry.location}
              {entry.year && ' · ' + entry.year}
            </p>
            <h1 className="section-title">{entry.title}</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{entry.summary}</p>
          </div>
          <Link href={gallery} className="group relative block overflow-hidden rounded-sm bg-paper lg:row-span-2 lg:row-start-1">
            <Image src={project.image} alt={project.alt} width={width} height={height} preload quality={85}
              sizes="(min-width: 1024px) 56vw, 92vw" className="h-auto max-h-[70svh] w-full object-contain" />
            <span className="absolute bottom-3 left-3 rounded-sm bg-black/75 px-3 py-2 text-sm text-white group-hover:underline">
              {project.label === 'En instalación' ? 'En instalación · ' : ''}Ampliar foto ↗
            </span>
          </Link>
          <div className="self-start">
            {entry.duration && (
              <p className="mb-4 border-t border-walnut/20 pt-4 text-sm">
                <span className="font-semibold">Tiempo de trabajo</span> · {entry.duration}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={whatsappLink('Hola, quisiera cotizar algo similar a ' + entry.title + '. ' + url)}
                target="_blank" rel="noopener noreferrer" className="button-primary">Cotizar por WhatsApp</a>
              <SaveIdea id={project.id} label={entry.title} />
            </div>
            {simulation && (
              <div className="mt-3">
                <Link href={simulation} className="text-link">Probar estos acabados en el simulador →</Link>
                <p className="text-sm text-muted">Usamos una plantilla similar. Puedes ajustar los detalles que faltan en la ficha.</p>
              </div>
            )}
          </div>
        </header>
        <section className="my-10 grid gap-6 border-t border-walnut/20 pt-8 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="font-display text-3xl">Cómo lo hicimos</h2>
            <p className="mt-4 max-w-2xl whitespace-pre-line leading-relaxed">{entry.story}</p>
          </div>
          {!!samples.length && <div>
            <h2 className="font-display text-3xl">Materiales y acabados</h2>
            <p className="mt-2 text-sm text-muted">Muestras ilustrativas. Confirma el tono con una muestra física.</p>
            <ul className="mt-3 divide-y divide-walnut/15">
              {samples.map(sample => (
                <li key={sample.id} className="flex items-center justify-between gap-2 py-2">
                  <Link href={'/materiales#' + sample.id} className="text-link">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-sm border border-walnut/10" style={{ backgroundColor: sample.color }}>
                      {sample.image && <Image src={sample.image} alt="" fill sizes="44px" className="object-cover" />}
                    </span>
                    {sample.name}
                  </Link>
                  <SaveIdea id={sample.id} label={sample.name} />
                </li>
              ))}
            </ul>
          </div>}
        </section>
        {!!views.length && <section className="my-10">
          <h2 className="font-display text-3xl">Más detalles del proyecto</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {views.map(view => view.video ? (
              <video key={view.video} controls playsInline preload="none" poster={view.image} src={view.video}
                aria-label={view.alt} className="aspect-video w-full rounded-sm bg-black object-contain" />
            ) : (
              <Link key={view.image} href={gallery + '&foto=' + view.number} className="group">
                <div className="relative aspect-video overflow-hidden rounded-sm bg-paper">
                  <Image fill alt={view.alt} src={view.image} sizes="(min-width:640px) 46vw, 90vw" className="object-contain" />
                </div>
                <span className="text-link">{view.label === 'Render' ? 'Render ilustrativo' : view.label ?? view.alt} ↗</span>
              </Link>
            ))}
          </div>
        </section>}
      </article>
      <section className="border-t border-walnut/20 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl">{related.length ? 'Proyectos relacionados' : 'Más proyectos'}</h2>
          <Link href={'/galeria?categoria=' + project.category} className="text-link">Ver en la galería →</Link>
        </div>
        {!!related.length && <ul className="mt-5 grid gap-6 sm:grid-cols-3">
          {related.map(item => {
            const photo = projectPhoto(item.id);
            return (
              <li key={item.id}>
                <Link href={'/proyectos/' + item.id} className="group">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                    <Image fill src={photo.image} alt={photo.alt} sizes="(min-width:640px) 31vw, 90vw"
                      className="object-cover" style={{ objectPosition: photo.position }} />
                  </div>
                  <h3 className="mt-3 font-display text-xl group-hover:underline">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.location}</p>
                </Link>
              </li>
            );
          })}
        </ul>}
      </section>
    </main>
  );
}
