import { pageMetadata, serviceSchema } from '@/lib/seo';
import { projectPhoto, serviceProjects } from '@/data/projects';
import JsonLd from '@/components/JsonLd';

import ServiceHero from '@/components/ServiceHero';

import ServiceProjects from '@/components/ServiceProjects';

import ServiceGuide, { type GuideOption } from '@/components/ServiceGuide';

import ServiceFAQ, { type FAQItem } from '@/components/ServiceFAQ';

import Materials, { type MaterialItem } from '@/components/Materials';

import Process from '@/components/Process';
import Cotizar from '@/components/Cotizar';

const cover = {
  image: '/cocina-gris-hero.png',
  alt: 'Cocina gris con isla central, luz bajo los gabinetes y horno junto a la refrigeradora',
};
const processPhoto = projectPhoto('cocina-horno-empotrado-vetas');

export const metadata = pageMetadata(
  'Cocinas y Muebles de Cocina a Medida en Panamá',
  'Diseño y fabricación de cocinas y muebles de cocina a medida en Panamá. Gabinetes, gavetas, almacenamiento y acabados adaptados a cada espacio.',
  '/cocinas',
  cover.image,
  cover.alt,
);

/* =================================
   PROYECTOS
================================= */

const kitchenProjects = serviceProjects('cocinas');

/* =================================
   GUÍA DEL PROYECTO
================================= */

const guideOptions: GuideOption[] = [
  {
    title: 'Un frente o dos paredes en L',
    description:
      'Una cocina lineal reúne todo en una pared y deja libre el paso. Si tienes una esquina disponible, la distribución en L permite separar el fregador de la zona de cocción y ganar superficie de trabajo.',
    links: [
      { topic: 'Lineales', label: 'Cocinas lineales' },
      { topic: 'En L', label: 'Cocinas en L' },
    ],
  },
  {
    title: 'Tres paredes en U',
    description:
      'Una U ofrece más gavetas y gabinetes en el perímetro. Antes de elegirla, comprueba cuánto espacio queda entre los dos frentes con la refrigeradora y el horno abiertos.',
    links: [
      { topic: 'En U', label: 'Cocinas en U' },
    ],
  },
  {
    title: 'Isla central o barra',
    description:
      'Una isla necesita paso a su alrededor. Si el recorrido queda estrecho, una barra unida al mueble puede ofrecer un espacio para comer o preparar alimentos sin ocupar el centro.',
    links: [
      { topic: 'Con isla', label: 'Cocinas con isla' },
      { topic: 'Con barra', label: 'Cocinas con barra' },
    ],
  },
];

/* =================================
   MATERIALES PARA COCINAS
================================= */

const kitchenMaterials: MaterialItem[] = [
  {
    title: 'Aglomerado hidrófugo',

    description:
      'Trabajamos principalmente con tableros de aglomerado hidrófugo revestidos de melamina de IMECA.',

    image: '/aglomerado-hidrofugo.png',

    alt: 'Aglomerado hidrófugo para muebles de cocina a medida en Panamá',
  },

  {
    title: 'Sobres de cuarzo',

    description:
      'Superficies modernas, resistentes y disponibles en diferentes acabados.',

    image: '/cuarzo.png',

    alt: 'Sobre de cuarzo para cocina moderna a medida',
  },

  {
    title: 'Sobres de granito',

    description:
      'Piedra natural resistente que aporta carácter y durabilidad a la cocina.',

    image: '/granito.png',

    alt: 'Sobre de granito para cocina a medida en Panamá',
  },

  {
    title: 'Herrajes para puertas y gavetas',

    description:
      'Podemos incluir bisagras, rieles ocultos y brazos de apertura Blum según el diseño.',

    image: '/herraje.png',

    alt: 'Herrajes para muebles de cocina fabricados a medida',
  },

  {
    title: 'Iluminación LED',

    description:
      'Iluminación integrada para mejorar la funcionalidad y resaltar el diseño.',

    image: '/luces-led.png',

    alt: 'Iluminación LED integrada en cocina moderna',
  },

  {
    title: 'Distribución funcional',

    description:
      'Diseñamos módulos y almacenamiento para aprovechar mejor cada espacio disponible.',

    image: '/espacios-funcionales.png',

    alt: 'Distribución funcional de cocina diseñada a medida',
  },
];

/* =================================
   PREGUNTAS FRECUENTES
================================= */

const faqs: FAQItem[] = [
  {
    question:
      '¿Fabrican gabinetes, gavetas y módulos de cocina completamente a medida?',

    answer:
      'Sí. Cada cocina se diseña según las dimensiones reales del espacio y las necesidades del cliente. La distribución puede incluir gabinetes, gavetas, módulos aéreos y diferentes soluciones de almacenamiento.',
  },

  {
    question: '¿Toman en cuenta los electrodomésticos al diseñar la cocina?',

    answer:
      'Sí. El diseño contempla las dimensiones y espacios necesarios para nevera, estufa, horno, microondas, extractor, fregador y otros elementos que formen parte del proyecto. El diseño debe ser aprobado por el cliente antes de iniciar la fabricación.',
  },

  {
    question: '¿Pueden entregar la cocina terminada y lista para usar?',

    answer:
      'Sí. Podemos encargarnos del proyecto de forma integral, incluyendo la instalación de los muebles, trabajos básicos de plomería y electricidad, fregadores comunes, extractores y electrodomésticos contemplados en el diseño. Si alguna instalación requiere condiciones especiales, se evalúa y se considera dentro de la cotización.',
  },

  {
    question:
      '¿Pueden encargarse también de plomería, electricidad y albañilería?',

    answer:
      'Sí. Definimos contigo qué trabajos hacen falta y los incluimos en el alcance de la cotización. Así podemos coordinar los puntos de agua y electricidad antes de instalar los gabinetes.',
  },

  {
    question: '¿Cuánto demora la instalación de una cocina?',

    answer:
      'Cuando el espacio está preparado y todos los elementos acordados están disponibles, normalmente buscamos completar la instalación de una cocina residencial en un solo día. Esto permite reducir las molestias dentro del hogar y optimizar el trabajo de instalación. Proyectos o trabajos adicionales pueden requerir más tiempo.',
  },

  {
    question: '¿Puedo elegir los materiales, colores y acabados?',

    answer:
      'Sí. La cotización de los tableros parte del catálogo de IMECA. Si prefieres un acabado de otra tienda de confianza, confirmamos la disponibilidad y actualizamos la cotización con los precios de ese proveedor.',
  },

  {
    question:
      '¿Qué ocurre si quiero hacer cambios después de aprobar el diseño?',

    answer:
      'Los cambios pueden evaluarse, pero modificaciones o trabajos adicionales solicitados después de aprobar el diseño pueden afectar materiales, tiempo de instalación y mano de obra. Cuando sea necesario, se realizará un ajuste en la cotización antes de continuar.',
  },

  {
    question: '¿Qué garantía tienen las cocinas?',

    answer:
      'Ofrecemos una garantía de 3 meses por defectos relacionados con la instalación. La garantía no cubre daños ocasionados por mal uso, productos de limpieza inadecuados, sustancias abrasivas u otras condiciones ajenas al trabajo de instalación.',
  },
];

export default function CocinasPage() {
  /* =================================
     DATOS ESTRUCTURADOS SEO
  ================================= */

  const structuredData = serviceSchema(
    'Cocinas y Muebles de Cocina a Medida en Panamá',
    'Diseño y fabricación de cocinas y muebles de cocina a medida en Panamá. Gabinetes, gavetas, almacenamiento y acabados adaptados a cada espacio.',
    '/cocinas',
    faqs,
  );

  return (
    <main id="contenido" tabIndex={-1} className="bg-white">
      {/* =================================
          DATOS PARA GOOGLE
      ================================= */}

      <JsonLd data={structuredData} />

      {/* =================================
          HERO
      ================================= */}

      <ServiceHero
        title="Cocinas a medida en Panamá"
        description="Diseñamos y fabricamos gabinetes, gavetas e islas según el espacio disponible y tu forma de cocinar."
        image={cover.image}
        imageAlt={cover.alt}
        whatsappMessage="Hola, quisiera cotizar una cocina a medida."
        projectsHref="#proyectos"
        projectsLabel="Ver proyectos de cocinas"
      />

      <ServiceProjects
        title="Proyectos de cocina"
        projects={kitchenProjects}
        galleryHref="/galeria?categoria=cocinas"
      />

      {/* =================================
          GUÍA DEL PROYECTO
      ================================= */}

      <ServiceGuide
        category="cocinas"
        title="¿Qué distribución te conviene?"
        introduction="Anota el largo de cada pared y dónde están las puertas, ventanas y tomas de agua. Una foto y las medidas de tus electrodomésticos nos ayudan a orientar la primera conversación."
        options={guideOptions}
      />

      {/* =================================
          MATERIALES
      ================================= */}

      <Materials
        title="Materiales y acabados para tu cocina"
        description="Elige entre sobres de cuarzo, granito o piedra sinterizada. Podemos combinar el sobre con frentes lisos o veteados del catálogo de IMECA."
        materials={kitchenMaterials}
      />

      {/* =================================
          PROCESO
      ================================= */}

      <Process
        image={processPhoto.image}
        imageAlt={processPhoto.alt}
        whatsappMessage="Hola, quisiera cotizar una cocina a medida."
      />

      {/* =================================
          PREGUNTAS FRECUENTES
      ================================= */}

      <ServiceFAQ
        title="Preguntas sobre nuestras cocinas"
        description="Conoce más sobre el diseño, fabricación, instalación y entrega de nuestras cocinas a medida."
        faqs={faqs}
      />

      {/* =================================
          COTIZAR
      ================================= */}

      <Cotizar defaultProject="Cocina residencial" />
    </main>
  );
}
