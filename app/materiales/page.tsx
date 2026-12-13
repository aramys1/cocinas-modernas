import Link from 'next/link';
import ServiceHero from '@/components/ServiceHero';
import Cotizar from '@/components/Cotizar';
import SaveIdea from '@/components/SaveIdea';
import { finishes } from '@/data/finishes';
import { pageMetadata } from '@/lib/seo';
import { projectPhoto } from '@/data/projects';

const cover = projectPhoto('cocina-gris-torre-lateral');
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
        projectsHref="#opciones" projectsLabel="Comparar opciones" />
      <section className="site-width py-12 md:py-20" id="opciones">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">Opciones para tu proyecto</h2>
          <Link href="/galeria?favoritos=1" className="text-link">Ver y cotizar mis favoritos</Link>
        </div>
        <ul className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {finishes.map(option => (
            <li key={option.id} className="flex flex-col items-start border-t border-walnut/25 pt-5">
              <h3 className="font-display text-2xl">{option.name}</h3>
              <p className="mb-2 mt-3 flex-1 leading-relaxed text-muted">{option.text}</p>
              <SaveIdea id={option.id} label={option.name} />
            </li>
          ))}
        </ul>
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
