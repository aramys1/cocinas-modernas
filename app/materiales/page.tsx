import Link from 'next/link';
import ServiceHero from '@/components/ServiceHero';
import Cotizar from '@/components/Cotizar';
import FinishCard from '@/components/FinishCard';
import { finishes } from '@/data/finishes';
import { pageMetadata } from '@/lib/seo';
import { projectPhoto } from '@/data/projects';
import { projectCases } from '@/data/cases';

const cover = projectPhoto('cocina-gris-torre-lateral');
const boards = finishes.filter(item => item.group === 'Colores de tableros');
const surfaces = finishes.filter(item => item.group === 'Sobres');
const sections = [
  { id: 'colores', title: 'Colores de tableros', items: boards, compact: true },
  { id: 'sobres', title: 'Sobres de cocina', items: surfaces.filter(item => !item.id.startsWith('cuarzo-')) },
  { id: 'tonos-cuarzo', title: 'Tonos de cuarzo', items: surfaces.filter(item => item.id.startsWith('cuarzo-')) },
  { id: 'detalles', title: 'Tableros, herrajes y luz', items: finishes.filter(item => ['Tableros', 'Herrajes', 'Iluminación'].includes(item.group)) },
];
export const metadata = pageMetadata(
  'Materiales y herrajes para muebles a medida en Panamá',
  'Compara opciones de melamina, sobres de granito, cuarzo y piedra sinterizada, iluminación y herrajes Blum. Guarda tus preferencias para cotizar.',
  '/materiales', cover.image, cover.alt,
);
export default function MaterialsPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <ServiceHero title="Materiales y acabados" image={cover.image} imageAlt={cover.alt}
        description="Elige los detalles que te interesan y guárdalos junto a tus proyectos favoritos. Confirmamos colores, disponibilidad y precio al preparar la propuesta."
        whatsappMessage="Hola, me gustaría consultar las opciones de materiales y acabados."
        projectsHref="#opciones" projectsLabel="Ver muestrario" />
      <section className="site-width py-12 md:py-20" id="opciones">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">Opciones para tu proyecto</h2>
          <Link href="/galeria?favoritos=1" className="text-link">Ver y cotizar mis favoritos</Link>
        </div>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">
          Los tonos y las texturas de madera y piedra son ilustrativos. Para los tableros consultamos el catálogo de Hispanos y la disponibilidad en IMECA. Confirmamos el acabado con una muestra física.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link className="button-primary" href="/materiales/elegir">Ayúdame a elegir materiales →</Link>
          <Link className="text-link" href="/simulador" prefetch={false}>Combina colores y acabados en el simulador</Link>
        </div>
        <nav aria-label="Secciones del muestrario" className="mt-5 flex flex-wrap gap-x-5 border-y border-walnut/15">
          {sections.map(section => (
            <a key={section.id} href={'#' + section.id} className="text-link">{section.title}</a>
          ))}
        </nav>
        {sections.map(section => (
          <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
            <h2 className="font-display text-3xl">{section.title}</h2>
            <ul className={section.compact
              ? 'mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5'
              : 'mt-5 grid gap-6 sm:grid-cols-3'}>
              {section.items.map(option => {
                const example = projectCases.find(project => project.finishIds.includes(option.id));
                return (
                  <li key={option.id} id={option.id} className="flex min-w-0 scroll-mt-24 flex-col">
                    <FinishCard option={option} />
                    {example && (
                      <Link href={'/proyectos/' + example.id} className="text-link shrink-0"
                        aria-label={`Ver ${option.name} en el proyecto ${example.title}`}>
                        Ver en proyecto ↗
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <div className="mt-10 border-l-2 border-gold pl-6">
          <h2 className="font-display text-2xl">¿Viste otro color en una tienda?</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">
            Envíanos una foto o el código del acabado. Tomamos como referencia los precios de IMECA. Si eliges un color de otro proveedor, como Tandor o Multiláminas, prepararemos una nueva cotización con el precio de esa tienda antes de confirmar el cambio.
          </p>
          <Link className="text-link mt-2" href="/galeria">Explorar proyectos por tono</Link>
        </div>
      </section>
      <Cotizar />
    </main>
  );
}
