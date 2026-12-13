import { whatsappLink } from '@/lib/site-config';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Medición del espacio',
    description:
      'Evaluamos el espacio y tomamos medidas para planificar el diseño y la instalación.',
  },
  {
    number: '02',
    title: 'Cotización personalizada',
    description:
      'Te presentamos el diseño, materiales y presupuesto adaptado a tu proyecto.',
  },
  {
    number: '03',
    title: 'Aprobación y pago',
    description:
      'Ajustamos los detalles finales, apruebas el proyecto y confirmas tu pedido.',
  },
  {
    number: '04',
    title: 'Fabricación',
    description:
      'Normalmente trabajamos en sitio para ajustar los módulos a los ángulos y desniveles de cada pared.',
  },
  {
    number: '05',
    title: 'Instalación final',
    description:
      'Instalamos tus muebles y completamos los trabajos contemplados en el alcance acordado.',
  },
];

type ProcessProps = {
  image?: string;
  imageAlt?: string;
  whatsappMessage?: string;
};

export default function Process({
  image = '/process.png',
  imageAlt = 'Cocina con gabinetes en acabado madera',
  whatsappMessage = 'Hola, quisiera cotizar un trabajo de ebanistería.',
}: ProcessProps) {
  return (
    <section className="bg-paper py-14 md:py-20">
      <div className="site-width grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-sm lg:aspect-[4/5] lg:max-w-none">
          <Image
            src={image}
            alt={imageAlt}
            quality={85}
            fill
            sizes="(min-width: 1584px) 715px, (min-width: 1024px) 46vw, (min-width: 600px) 560px, calc(100vw - 40px)"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="section-title">Cómo trabajamos</h2>
          <ol className="mt-7 space-y-5 md:mt-9">
            {steps.map((step) => (
              <li key={step.number} className="flex items-baseline gap-4 md:gap-6">
                <span aria-hidden="true" className="shrink-0 font-display text-xl font-medium text-brass tabular-nums">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold md:text-xl">{step.title}</h3>
                  <p className="mt-1 max-w-lg text-sm leading-relaxed text-muted md:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link mt-6"
          >
            Cotizar por WhatsApp
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
