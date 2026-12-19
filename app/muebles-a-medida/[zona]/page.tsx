import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { projectCases } from '@/data/cases';
import { projectPhoto } from '@/data/projects';
import { organization, pageMetadata } from '@/lib/seo';
import { absoluteUrl, areaFor, areas, whatsappLink } from '@/lib/site-config';

const details = {
  'ciudad-de-panama': {
    cover: 'cocina-gris',
    description: 'Explora cocinas, clósets, baños y centros de TV a medida en Ciudad de Panamá, con proyectos en Avenida Balboa y Punta Paitilla.',
    intro: 'En un dormitorio de Avenida Balboa, aprovechamos toda la altura de la pared para combinar un centro de TV con gavetas. En Punta Paitilla, revestimos parte del área social de un edificio e instalamos un muro de escalada.',
    tip: 'Si vives en un edificio, cuéntanos qué horarios de trabajo permite la administración y cómo es el acceso al apartamento. Así podemos planificar el traslado de los tableros y la instalación.',
  },
  'panama-oeste': {
    cover: 'cocina-barra-lamparas-colgantes',
    description: 'Conoce dos ampliaciones de cocina en Arraiján y un baño en La Chorrera. Diseñamos e instalamos muebles a medida en Panamá Oeste.',
    intro: 'En Arraiján resolvimos dos ampliaciones de cocina de formas distintas. En una distribuimos los gabinetes en L y en la otra añadimos una barra abierta al comedor. En La Chorrera instalamos un mueble de baño suspendido con luz indirecta.',
    tip: 'Si estás ampliando la cocina, envíanos una foto donde se vea la conexión con el comedor e indícanos qué electrodomésticos vas a conservar. Durante la visita revisamos las medidas y el paso disponible para una barra.',
  },
  colon: {
    cover: 'cocina-lineal-sobre-gris',
    description: 'Fabricamos e instalamos muebles a medida en toda la provincia de Colón, incluida Costa Abajo. Conoce nuestras cocinas y centros de TV.',
    intro: 'Trabajamos en toda la provincia de Colón. En Costa Abajo hemos realizado varios proyectos, entre ellos una cocina de terraza con espacio para una nevera de bar. En la ciudad de Colón remodelamos una cocina en L con el fregador bajo la ventana.',
    tip: 'Para coordinar la visita, indícanos la comunidad y una referencia de acceso. Si quieres conservar una base de concreto, como en una de las cocinas que ves aquí, envíanos una foto para revisar cómo integrar las puertas y gavetas.',
  },
};

type Props = { params: Promise<{ zona: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => areas.map(area => ({ zona: area.slug }));

async function getArea({ params }: Props) {
  const { zona } = await params;
  const area = areas.find(item => item.slug === zona);
  if (!area) notFound();
  return { ...details[area.slug], area, title: 'Muebles a medida en ' + area.name, path: '/muebles-a-medida/' + area.slug };
}

export async function generateMetadata(props: Props) {
  const { title, description, path, cover } = await getArea(props);
  const photo = projectPhoto(cover);
  return pageMetadata(title, description, path, photo.image, photo.alt);
}

export default async function AreaPage(props: Props) {
  const { area, title, path, description, intro, tip, cover } = await getArea(props);
  const cases = projectCases.filter(entry => areaFor(entry.location) === area)
    .sort((a, b) => Number(b.id === cover) - Number(a.id === cover));
  const contact = whatsappLink('Hola, quisiera cotizar muebles a medida en ' + area.name + '.');
  return (
    <main id="contenido" tabIndex={-1} className="site-width pb-16 pt-24">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', name: title, description,
        url: absoluteUrl(path), provider: { '@id': organization['@id'] },
        areaServed: { '@type': area.slug === 'ciudad-de-panama' ? 'City' : 'AdministrativeArea', name: area.name, containedInPlace: organization.areaServed },
      }} />
      <Link href="/muebles-a-medida" className="text-link">← Muebles a medida en Panamá</Link>
      <h1 className="section-title mt-3">{title}</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted">{intro}</p>
      <div className="my-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((entry, index) => {
          const photo = projectPhoto(entry.id);
          return (
            <Link key={entry.id} href={'/proyectos/' + entry.id} className="group">
              <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                <Image src={photo.image} alt={photo.alt} fill preload={index === 0} className="object-cover" style={{ objectPosition: photo.position }} sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw" />
              </div>
              <p className="mt-4 text-sm font-semibold text-brass">{entry.location}</p>
              <h2 className="mt-1 font-display text-2xl font-semibold group-hover:underline">{entry.title}</h2>
            </Link>
          );
        })}
      </div>
      <section className="max-w-3xl border-t border-walnut/20 pt-8">
        <h2 className="font-display text-3xl font-semibold">Cómo coordinar la visita en {area.name}</h2>
        <p className="my-4 leading-relaxed text-muted">{tip}</p>
        <a href={contact} className="button-primary">Cotizar por WhatsApp</a>
      </section>
    </main>
  );
}
