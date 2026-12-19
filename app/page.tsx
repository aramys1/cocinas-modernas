import Link from 'next/link';
import { areas } from '@/lib/site-config';
import Transformation from '@/components/Transformation';
import { projectPhoto } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';
import HomeHero from '@/components/HomeHero';
import { HeroLayout } from '@/components/ServiceHero';

import Benefits from '@/components/Benefits';
import Process from '@/components/Process';
import Galeria from '@/components/Galeria';
import Materials from '@/components/Materials';
import PreguntasFrecuentes from '@/components/PreguntasFrecuentes';
import Cotizar from '@/components/Cotizar';

const cover = projectPhoto('cocina-isla-ventana-gabinetes-veteados');
const slides = [
  cover,
  projectPhoto('centro-tv-repisas-doradas-chimenea'),
  projectPhoto('salon-sillones-pedicura'),
].map(({ category, image, alt, position }) => ({
  category,
  image,
  imageAlt: alt,
  imagePosition: category === 'cocinas' ? '65% 50%' : position,
}));
const processPhoto = projectPhoto('cocina-barra-lamparas-colgantes');

export const metadata = pageMetadata(
  'Cocinas Modernas Panamá | Diseño y muebles a medida',
  'Diseñamos, fabricamos e instalamos cocinas modernas en Panamá. Explora proyectos reales, prueba colores en el simulador y cotiza tus muebles a medida por WhatsApp.',
  '/',
  cover.image,
  cover.alt,
);

export default function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      <HeroLayout
        title="Cocinas modernas en Panamá"
        description="Diseñamos, fabricamos e instalamos cocinas, clósets y muebles de TV a medida. Más de 20 años en remodelaciones."
        whatsappMessage="Hola, quisiera cotizar muebles a medida."
      >
        <HomeHero slides={slides} />
      </HeroLayout>

      <Galeria />
      <section className="bg-paper">
        <div className="site-width grid gap-6 py-12 md:grid-cols-2 md:py-16">
          <div>
            <h2 className="section-title">Más de 20 años en remodelaciones</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">Con personal propio y maquinaria especializada, trabajamos en sitio para ajustar los muebles a las paredes de tu espacio.</p>
            <Link href="/nosotros" className="text-link mt-2">Conoce al equipo y nuestra forma de trabajar</Link>
          </div>
          <div className="flex flex-col justify-center divide-y divide-walnut/20">
            {[['muebles-de-bano', 'Muebles de baño'], ['mobiliario-comercial', 'Mobiliario comercial'], ['muebles-de-oficina', 'Muebles de oficina']].map(([slug, label]) => (
              <Link key={slug} href={'/' + slug} className="flex items-center justify-between py-4 font-display text-2xl hover:text-brass">
                {label}<span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="site-width flex flex-wrap items-center justify-between gap-4 py-10">
        <div>
          <h2 className="font-display text-3xl font-semibold">Dónde trabajamos</h2>
          <Link className="text-link mt-2" href="/muebles-a-medida">Muebles a medida en Panamá</Link>
        </div>
        <div className="flex flex-wrap gap-x-6">
          {areas.map(area => (
            <Link key={area.slug} className="text-link" href={'/muebles-a-medida/' + area.slug}>{area.name}</Link>
          ))}
        </div>
      </section>
      <Transformation />
      <Benefits />
      <Process image={processPhoto.image} imageAlt={processPhoto.alt} />
      <Materials simulator="home" />
      <PreguntasFrecuentes />
      <Cotizar />
    </main>
  );
}
