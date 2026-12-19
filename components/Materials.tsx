import Link from 'next/link';
import Image from 'next/image';
import { defaults, designPath, encodeDesign } from '@/lib/project-designs';

const simulatorLinks = {
  home: { href: '/simulador', label: 'Simulador de cocinas y clósets' },
  kitchen: { href: designPath(encodeDesign(0, defaults(0))), label: 'Prueba colores y sobres en tu cocina' },
  closet: { href: designPath(encodeDesign(2, defaults(2))), label: 'Personaliza las puertas y tiradores de tu clóset' },
};

export type MaterialItem = {
  title: string;
  description: string;
  image: string;
  alt?: string;
};

type MaterialsProps = {
  title?: string;
  description?: string;
  materials?: MaterialItem[];
  simulator?: keyof typeof simulatorLinks;
};

const defaultMaterials: MaterialItem[] = [
  {
    title: 'Aglomerado hidrófugo',
    description:
      'Tableros resistentes a la humedad para muebles de uso diario.',
    image: '/acabados/aglomerado-hidrofugo.webp',
    alt: 'Aglomerado hidrófugo para fabricación de muebles a medida',
  },
  {
    title: 'Sobres de granito',
    description: 'Piedra natural con variaciones de tono y veta.',
    image: '/acabados/granito.webp',
    alt: 'Sobre de granito para cocinas a medida',
  },
  {
    title: 'Sobres de cuarzo',
    description: 'Superficies de cuarzo para el área de trabajo.',
    image: '/acabados/cuarzo.webp',
    alt: 'Sobre de cuarzo para cocina moderna',
  },
  {
    title: 'Iluminación LED',
    description: 'Luz integrada bajo gabinetes y en repisas.',
    image: '/acabados/detalle-led-cocina.webp',
    alt: 'Iluminación LED integrada en muebles a medida',
  },
  {
    title: 'Herrajes',
    description: 'Bisagras, brazos de apertura y rieles ocultos con opciones Blum.',
    image: '/acabados/gavetas-persiana.webp',
    alt: 'Herrajes para muebles fabricados a medida',
  },
  {
    title: 'Distribución interior',
    description: 'Divisiones y repisas según lo que necesitas guardar.',
    image: '/acabados/casilleros.webp',
    alt: 'Diseño funcional de muebles y almacenamiento',
  },
];

export default function Materials({
  title = 'Materiales y acabados',
  description,
  materials = defaultMaterials,
  simulator,
}: MaterialsProps) {
  const columns = materials.length === 6
    ? 'md:grid-cols-3 xl:grid-cols-6'
    : 'lg:grid-cols-4';

  return (
    <section className="site-width py-14 md:py-20">
      <h2 className="section-title max-w-4xl">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{description}</p>
      )}
      <ul className={`mt-8 grid gap-x-4 gap-y-8 min-[370px]:grid-cols-2 md:gap-x-6 ${columns}`}>
        {materials.map((item) => (
          <li key={item.title}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-paper">
              <Image
                src={item.image}
                alt={item.alt ?? item.title}
                fill
                sizes={materials.length === 6
                  ? '(min-width: 1280px) 230px, (min-width: 768px) 30vw, (min-width: 370px) 45vw, 90vw'
                  : '(min-width: 1024px) 350px, (min-width: 370px) 45vw, 90vw'}
                className="object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg leading-tight font-semibold md:text-xl">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
        <Link href="/materiales" className="text-link">Comparar y guardar materiales y herrajes</Link>
        {simulator && (
          <Link href={simulatorLinks[simulator].href} className="text-link" prefetch={false}>
            {simulatorLinks[simulator].label}
          </Link>
        )}
      </div>
    </section>
  );
}
