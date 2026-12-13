import Image from 'next/image';
import Link from 'next/link';
import { projectPhoto } from '@/data/projects';

export default function Transformation() {
  const kitchen = projectPhoto('cocina-gris-torre-lateral');
  const views = [kitchen, ...(kitchen.views ?? [])];
  const stages = ['Antes', 'Render', 'Después'].map(label => views.findIndex(view => view.label === label));
  if (stages.includes(-1)) return null;
  return (
    <section className="site-width py-12 md:py-16" id="antes-y-despues">
      <h2 className="section-title">Antes, diseño y resultado</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Compara el espacio original con el render y la cocina instalada. El sobre gira bajo la ventana y la torre aprovecha la altura de la pared del fondo.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {stages.map(index => {
          const photo = views[index];
          return (
          <Link key={photo.image} href={'/galeria?proyecto=' + kitchen.id + '&foto=' + (index + 1)}
            className="group relative block aspect-video overflow-hidden rounded-sm bg-paper">
            <Image fill src={photo.image} alt={photo.alt} quality={85} sizes="(min-width: 1584px) 480px, (min-width: 768px) 31vw, 90vw"
              className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]" />
            <span className="absolute bottom-3 left-3 rounded-sm bg-black/75 px-3 py-2 text-sm font-semibold text-white">
              {photo.label === 'Render' ? 'Render ilustrativo' : photo.label} ↗
            </span>
          </Link>
          );
        })}
      </div>
    </section>
  );
}
