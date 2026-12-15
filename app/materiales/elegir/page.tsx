import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import MaterialSelector from './MaterialSelector';

export const metadata = pageMetadata(
  'Cómo elegir sobres y colores de cocina en Panamá',
  'Compara cuarzo, granito y piedra sinterizada. Encuentra una combinación de sobre y tablero para tu cocina y guarda tus preferencias para la visita.',
  '/materiales/elegir', '/acabados/cuarzo.webp', 'Sobre de cuarzo para cocina',
);

export default function ChooseMaterials() {
  return (
    <main id="contenido" tabIndex={-1} className="site-width pb-16 pt-24">
      <Link className="text-link" href="/materiales#opciones">← Volver al muestrario</Link>
      <h1 className="page-title mt-3">¿Qué materiales van con tu cocina?</h1>
      <p className="my-5 max-w-2xl leading-relaxed text-muted">
        Combina el sobre y las puertas según el uso de tu cocina. Puedes guardar cada opción para revisarla durante la visita.
      </p>
      <MaterialSelector />
    </main>
  );
}
