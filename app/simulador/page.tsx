import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ServiceFAQ from '@/components/ServiceFAQ';
import { organization, pageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site-config';
import Simulator from './Simulator';

const title = 'Simulador de cocinas y clósets en Panamá';
const description = 'Prueba colores de gabinetes, sobres y tiradores en cuatro modelos de cocinas y clósets. Guarda tu diseño gratis y cotízalo por WhatsApp.';

export const metadata = pageMetadata(title, description, '/simulador');

const application = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: title,
  description,
  url: absoluteUrl('/simulador'),
  publisher: { '@id': organization['@id'] },
  applicationCategory: 'DesignApplication',
  inLanguage: 'es-PA',
  isAccessibleForFree: true,
};

export default function SimulatorPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={application} />
      <div className="site-width pt-24">
        <h1 className="section-title">Simulador de cocinas y clósets</h1>
        <Simulator />
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          En la <Link className="underline underline-offset-4" href="/proyectos/cocina-gris-torre-lateral">cocina en L de Villa Lucre</Link>{' '}
          combinamos gabinetes superiores en Garden Oak, muebles bajos en gris suave y un sobre de cuarzo blanco.
          Prueba esos acabados con luz cálida y fría para ver cómo cambia el tono de la madera.
        </p>
      </div>
      <ServiceFAQ
        title="Cómo comparar tus diseños"
        faqs={[
          {
            question: '¿Cómo pruebo dos sobres en la misma cocina?',
            answer: 'Elige una cocina recta o en L y guarda el primer diseño. Cambia solo el sobre y guarda la segunda versión. En Favoritos podrás comparar las dos combinaciones en este navegador.',
          },
          {
            question: '¿Qué puedo cambiar en un clóset?',
            answer: 'Elige el clóset sencillo o el de dos torres. Prueba un color de puerta y compara cómo se ve con tiradores negros, grises o dorados.',
          },
          {
            question: '¿Cómo pido un precio para mi espacio?',
            answer: 'Usa «Cotizar diseño por WhatsApp» para compartir tu combinación. El simulador es gratuito. Para calcular el precio del mueble revisamos contigo la distribución y tomamos las medidas en el sitio.',
          },
        ]}
      />
      <nav aria-label="Explora muebles a medida" className="site-width flex flex-wrap gap-x-8 gap-y-4 pb-12">
        <Link className="text-link" href="/cocinas">Cocinas a medida →</Link>
        <Link className="text-link" href="/closets">Clósets y vestidores →</Link>
        <Link className="text-link" href="/materiales">Catálogo de materiales →</Link>
      </nav>
    </main>
  );
}
