import { installationWarranty } from '@/data/faq';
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
const processPhoto = projectPhoto('cocina-fregador-persiana');

export const metadata = pageMetadata(
  'Cocinas a medida en Panamá | Diseño y fabricación',
  'Explora cocinas en L, lineales y con isla instaladas en Panamá. Elige gabinetes, sobres y acabados para tu espacio y solicita una visita de medición.',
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
    title: 'Cocinas pequeñas en línea o en L',
    description:
      'En una cocina estrecha, colocar los gabinetes en una sola pared deja libre el paso. Si tienes una esquina disponible, puedes llevar la estufa al segundo tramo y dejar espacio junto al fregador para preparar los alimentos.',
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
    title: 'Cocinas con isla o barra',
    description:
      'Una isla necesita paso a su alrededor. Si el recorrido queda estrecho, una barra unida al mueble puede ofrecer un espacio para comer o preparar alimentos sin ocupar el centro.',
    links: [
      { topic: 'Con isla', label: 'Cocinas con isla' },
      { topic: 'Con barra', label: 'Cocinas con barra' },
    ],
  },
  {
    title: 'Remodelación de cocinas',
    description:
      'En Arraiján ampliamos una cocina para distribuir el fregador, la estufa y el microondas en dos paredes. Unimos ambos tramos con un sobre de cuarzo blanco. Si quieres renovar otros espacios, podemos coordinar los acabados con los de la cocina.',
    links: [
      { href: '/proyectos/cocina-gris-gavetas-veteadas', label: 'Ver la cocina en Arraiján' },
      { href: '/muebles-a-medida', label: 'Otros muebles a medida' },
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
      'Trabajamos principalmente con tableros de aglomerado hidrófugo revestidos de melamina que adquirimos en IMECA.',

    image: '/acabados/aglomerado-hidrofugo.webp',

    alt: 'Aglomerado hidrófugo para muebles de cocina a medida en Panamá',
  },

  {
    title: 'Sobres de cuarzo',

    description:
      'Superficies modernas, resistentes y disponibles en diferentes acabados.',

    image: '/acabados/cuarzo.webp',

    alt: 'Sobre de cuarzo para cocina moderna a medida',
  },

  {
    title: 'Sobres de granito',

    description:
      'Piedra natural resistente que aporta carácter y durabilidad a la cocina.',

    image: '/acabados/granito.webp',

    alt: 'Sobre de granito para cocina a medida en Panamá',
  },

  {
    title: 'Herrajes para puertas y gavetas',

    description:
      'Podemos incluir bisagras, rieles ocultos y brazos de apertura Blum según el diseño.',

    image: '/acabados/gavetas-veteadas.webp',

    alt: 'Herrajes para muebles de cocina fabricados a medida',
  },

  {
    title: 'Iluminación LED',

    description:
      'Iluminación integrada para mejorar la funcionalidad y resaltar el diseño.',

    image: '/acabados/detalle-led-cocina.webp',

    alt: 'Iluminación LED integrada en cocina moderna',
  },

  {
    title: 'Distribución funcional',

    description:
      'Diseñamos módulos y almacenamiento para aprovechar mejor cada espacio disponible.',

    image: '/acabados/puertas-vidrio.webp',

    alt: 'Distribución funcional de cocina diseñada a medida',
  },
];

/* =================================
   PREGUNTAS FRECUENTES
================================= */

const faqs: FAQItem[] = [
  {
    question:
      '¿Cómo diseñan los gabinetes de cocina a medida?',

    answer:
      'Medimos las paredes y revisamos dónde abren las puertas y ventanas. Después definimos contigo qué guardarás en cada módulo para elegir la altura de las repisas, el ancho de las gavetas y la ubicación de los gabinetes aéreos.',
  },

  {
    question: '¿Toman en cuenta los electrodomésticos al diseñar la cocina?',

    answer:
      'Sí. El diseño contempla las dimensiones y espacios necesarios para nevera, estufa, horno, microondas, extractor, fregador y otros elementos que formen parte del proyecto. El diseño debe ser aprobado por el cliente antes de iniciar la fabricación.',
  },

  {
    question: '¿Qué incluye la instalación de una cocina integral?',

    answer:
      'Además de los muebles de cocina, podemos instalar el fregador, el extractor y los electrodomésticos previstos en el diseño. Durante la visita revisamos las conexiones y detallamos en la cotización los trabajos necesarios para dejar la cocina lista para usar.',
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
      'Una cocina residencial suele instalarse en un día si el espacio está preparado y todos los materiales y electrodomésticos ya están en el lugar. El tamaño de la cocina, el retiro de muebles anteriores y otros trabajos pueden ampliar el plazo.',
  },

  {
    question: '¿Puedo elegir los materiales, colores y acabados?',

    answer:
      'Sí. Tomamos como referencia el catálogo de Hispanos y cotizamos según los precios y la disponibilidad de IMECA. Si prefieres un acabado de otra tienda de confianza, confirmamos la disponibilidad y actualizamos la cotización con los precios de ese proveedor.',
  },

  {
    question:
      '¿Qué ocurre si quiero hacer cambios después de aprobar el diseño?',

    answer:
      'Los cambios pueden evaluarse, pero modificaciones o trabajos adicionales solicitados después de aprobar el diseño pueden afectar materiales, tiempo de instalación y mano de obra. Cuando sea necesario, se realizará un ajuste en la cotización antes de continuar.',
  },

  {
    question: '¿Qué garantía tienen las cocinas?',

    answer: installationWarranty,
  },
];

export default function CocinasPage() {
  /* =================================
     DATOS ESTRUCTURADOS SEO
  ================================= */

  const structuredData = serviceSchema(
    'Diseño de cocinas a medida en Panamá',
    'Explora cocinas en L, con isla o lineales. Diseñamos e instalamos gabinetes a medida en Panamá y te ayudamos a elegir sobres y acabados.',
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
        title="Cocinas modernas a medida en Panamá"
        description="Diseñamos y fabricamos gabinetes, gavetas e islas según el espacio disponible y tu forma de cocinar."
        image={cover.image}
        imageAlt={cover.alt}
        whatsappMessage="Hola, quisiera cotizar una cocina a medida."
        projectsHref="#proyectos"
        projectsLabel="Ver proyectos de cocinas"
      />

      <ServiceProjects
        title="Proyectos de cocinas a medida"
        projects={kitchenProjects}
        galleryHref="/galeria?categoria=cocinas"
      />

      {/* =================================
          GUÍA DEL PROYECTO
      ================================= */}

      <ServiceGuide
        category="cocinas"
        title="¿Qué distribución te conviene?"
        introduction="Cuéntanos cómo cocinas y qué equipos vas a usar. Nuestro equipo verifica las medidas, las conexiones de agua y la posición de puertas y ventanas durante la visita."
        options={guideOptions}
      />

      {/* =================================
          MATERIALES
      ================================= */}

      <Materials
        simulator="kitchen"
        title="Materiales y acabados para tu cocina"
        description="Elige entre sobres de cuarzo, granito o piedra sinterizada. Podemos combinar el sobre con frentes lisos o veteados del catálogo de Hispanos."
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
