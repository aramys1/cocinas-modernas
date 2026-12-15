import { pageMetadata } from '@/lib/seo';
import Simulator from './Simulator';

export const metadata = pageMetadata(
  'Simulador de cocinas y clósets a medida en Panamá',
  'Prueba colores de tableros, sobres y tiradores en dos cocinas y dos clósets. Descarga tu combinación para consultarla con Cocinas Modernas.',
  '/simulador',
);

export default function SimulatorPage() {
  return (
    <main id="contenido" tabIndex={-1} className="site-width pb-12 pt-24">
      <h1 className="section-title">Simulador de cocinas y clósets</h1>
      <Simulator />
    </main>
  );
}
