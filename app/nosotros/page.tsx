import Link from 'next/link';
import Cotizar from '@/components/Cotizar';
import ServiceHero from '@/components/ServiceHero';
import Transformation from '@/components/Transformation';
import PreguntasFrecuentes from '@/components/PreguntasFrecuentes';
import { projectPhoto } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';

const cover = projectPhoto('cocina-isla-ventana-gabinetes-veteados');
export const metadata = pageMetadata(
  'Nuestro equipo de remodelaciones en Panamá',
  'Conoce a Cocinas Modernas, nuestro trabajo en sitio y cómo planificamos muebles a medida para viviendas, empresas e instituciones en Panamá.',
  '/nosotros', cover.image, cover.alt,
);

export default function About() {
  return (
    <main id="contenido" tabIndex={-1}>
      <ServiceHero title="Más de 20 años en remodelaciones"
        description="Somos Cocinas Modernas. Desde Panamá Oeste atendemos proyectos en todo el país con personal propio y maquinaria especializada."
        image={cover.image} imageAlt={cover.alt} projectsHref="#antes-y-despues" projectsLabel="Ver una transformación" />
      <section className="site-width grid gap-8 border-b border-black/10 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="section-title">Por qué trabajamos en sitio</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Una pared puede tener medidas distintas en la base y a la altura de los gabinetes. Por eso revisamos el espacio contigo y solemos trabajar los muebles en el lugar, ajustando cada módulo a los desniveles y ángulos reales.
          </p>
          <Link className="text-link mt-3" href="/materiales">Cómo elegimos los materiales</Link>
        </div>
        <div>
          <h2 className="section-title">Dónde hemos trabajado</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Nuestra experiencia abarca residencias, salones de belleza, firmas de abogados, edificios empresariales y entidades públicas. También hemos realizado trabajos en hospitales, clínicas y consultorios odontológicos.
          </p>
          <Link className="text-link mt-3" href="/mobiliario-comercial">Ver soluciones para empresas</Link>
        </div>
      </section>
      <Transformation />
      <PreguntasFrecuentes />
      <Cotizar />
    </main>
  );
}
