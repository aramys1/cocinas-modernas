import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Cotizar from '@/components/Cotizar';
import { projectPhoto } from '@/data/projects';
import { organization, pageMetadata } from '@/lib/seo';
import { absoluteUrl, areas } from '@/lib/site-config';

const title = 'Muebles a medida en Panamá';
const description = 'Diseñamos, fabricamos e instalamos muebles para casas, oficinas y comercios. Explora cocinas, clósets, centros de TV y baños por espacio o por zona.';
const services = [
  ['cocinas', 'Cocinas a medida', 'cocina-gris', 'Distribuye el fregador, la estufa y las gavetas según tu forma de cocinar.'],
  ['closets', 'Clósets', 'closet-gris-gavetas-interiores', 'Combina barras, repisas y gavetas según las prendas que necesitas guardar.'],
  ['centros-de-tv', 'Centros de TV', 'centro-entretenimiento', 'Integra el televisor, los equipos y el almacenamiento en una sola pared.'],
  ['muebles-de-bano', 'Muebles de baño', 'bano-doble-lavamanos-flotante', 'Aprovecha el espacio alrededor de las tuberías con un mueble para uno o dos lavamanos.'],
  ['mobiliario-comercial', 'Mobiliario comercial', 'salon-sillones-pedicura', 'Organiza los puestos de trabajo y deja espacio para atender a cada cliente.'],
] as const;
const cover = projectPhoto(services[0][2]);
export const metadata = pageMetadata(title, description, '/muebles-a-medida', cover.image, cover.alt);

export default function Furniture() {
  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', name: title, description,
        url: absoluteUrl('/muebles-a-medida'), provider: { '@id': organization['@id'] },
        areaServed: areas.map(area => area.name),
      }} />
      <div className="site-width pb-14 pt-28">
        <h1 className="section-title">{title}</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">Visitamos tu espacio para medir las paredes, revisar las tomas y definir qué necesitas guardar. Nuestro equipo fabrica y ajusta los muebles en sitio para aprovechar los rincones y adaptarse a los desniveles.</p>
        <nav aria-label="Ver proyectos por zona" className="my-6 flex flex-wrap items-center gap-x-6">
          <strong>Proyectos por zona</strong>
          {areas.map(area => <Link key={area.slug} className="text-link" href={'/muebles-a-medida/' + area.slug}>{area.name}</Link>)}
        </nav>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([slug, label, id, detail], index) => {
            const photo = projectPhoto(id);
            return (
              <Link className="group" key={slug} href={'/' + slug}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                  <Image fill src={photo.image} alt={photo.alt} preload={index === 0} sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw" className="object-cover" style={{ objectPosition: photo.position }} />
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold group-hover:underline">{label}</h2>
                <p className="mt-2 text-muted">{detail}</p>
              </Link>
            );
          })}
          <div className="self-center">
            <h2 className="font-display text-2xl font-semibold">Oficinas y consultorios</h2>
            <p className="mt-2 text-muted">Planificamos escritorios, archivadores y áreas de recepción según el espacio que necesita cada persona para trabajar.</p>
            <Link className="text-link" href="/muebles-de-oficina">Ver muebles de oficina</Link>
          </div>
        </div>
      </div>
      <Cotizar />
    </main>
  );
}
