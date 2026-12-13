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

const cover = projectPhoto('centro-tv-repisas-doradas-chimenea');
const processPhoto = projectPhoto('mueble-tv-listones-asimetricos');

export const metadata = pageMetadata(
  'Centros de Entretenimiento a Medida en Panamá',
  'Diseño y fabricación de centros de entretenimiento y muebles de TV a medida en Panamá. Diseños modernos, funcionales y adaptados a cada espacio.',
  '/centros-de-tv',
  cover.image,
  cover.alt,
);

/* =================================
   PROYECTOS
================================= */

const tvProjects = serviceProjects('centros-de-tv');

/* =================================
   GUÍA DEL PROYECTO
================================= */

const guideOptions: GuideOption[] = [
  {
    title: 'Mueble suspendido',
    description:
      'Si quieres dejar libre el piso, podemos evaluar un módulo suspendido. Comparamos el ancho de la pantalla con el espacio entre puertas y esquinas, y revisamos la pared antes de definir los anclajes.',
    links: [
      { topic: 'Suspendidos', label: 'Ver muebles suspendidos' },
    ],
  },
  {
    title: 'Panelado y conexiones',
    description:
      'Un panel continuo puede integrar el cableado. Los listones ayudan a enmarcar la pantalla o delimitar una zona lateral. Cuéntanos dónde van la barra de sonido y las consolas para prever acceso a sus conexiones.',
    links: [
      { topic: 'Con listones', label: 'Ver paneles con listones' },
    ],
  },
  {
    title: 'Repisas e iluminación',
    description:
      'Piensa qué objetos quieres exhibir y cuáles prefieres guardar. Podemos combinar repisas iluminadas con gavetas para controles y compartimentos para los equipos.',
    links: [
      { topic: 'Con iluminación', label: 'Ver muebles iluminados' },
      { topic: 'Con chimenea', label: 'Ver diseños con chimenea' },
    ],
  },
];

/* =================================
   MATERIALES Y ACABADOS
================================= */

const tvMaterials: MaterialItem[] = [
  {
    title: 'Panelados y revestimientos',

    description:
      'Paneles y acabados que ayudan a integrar el televisor y el mobiliario dentro del diseño de la pared.',

    image: '/aglomerado-hidrofugo.png',

    alt: 'Panelados para centro de entretenimiento a medida en Panamá',
  },

  {
    title: 'Iluminación LED',

    description:
      'Iluminación decorativa integrada en paneles y repisas para destacar el diseño del mueble.',

    image: '/luces-led.png',

    alt: 'Iluminación LED en centro de entretenimiento moderno',
  },

  {
    title: 'Herrajes y accesorios',

    description:
      'Bisagras, correderas y accesorios que permiten mantener puertas y gavetas funcionales y discretas.',

    image: '/herraje.png',

    alt: 'Herrajes para muebles de televisión y centros de entretenimiento',
  },

  {
    title: 'Almacenamiento integrado',

    description:
      'Diseñamos módulos para organizar consolas, controles, equipos electrónicos y otros accesorios.',

    image: '/espacios-funcionales.png',

    alt: 'Almacenamiento integrado en centro de entretenimiento a medida',
  },
];

/* =================================
   PREGUNTAS FRECUENTES
================================= */

const faqs: FAQItem[] = [
  {
    question: '¿Instalan también el televisor y dejan el área lista para usar?',

    answer:
      'Sí. Podemos encargarnos de la instalación del centro de entretenimiento, televisor y otros elementos contemplados en el proyecto para entregar el área lista para usar. Si se requieren trabajos adicionales de remodelación, también pueden incluirse dentro de la cotización.',
  },

  {
    question: '¿Pueden ocultar los cables del televisor y los equipos?',

    answer:
      'Sí. Durante el diseño buscamos ocultar o integrar los cables y conexiones en la medida de lo posible para mantener el área limpia y ordenada. Esto puede incluir conexiones para televisión, consolas, barras de sonido y otros equipos incluidos en el proyecto.',
  },

  {
    question: '¿Pueden incluir electricidad, tomacorrientes e iluminación LED?',

    answer:
      'Sí. Podemos contemplar trabajos eléctricos básicos, puntos de conexión e iluminación LED como parte del diseño. Estos elementos deben definirse durante la planificación y cotización para integrarlos correctamente.',
  },

  {
    question:
      '¿Pueden hacer panelados y muebles completos alrededor del televisor?',

    answer:
      'Sí. Diseñamos panelados, módulos, gavetas, puertas, repisas, elementos aéreos y otras soluciones según el espacio y la idea del cliente. Podemos trabajar a partir de una propuesta propia o desarrollar el diseño a partir de referencias del cliente.',
  },

  {
    question:
      '¿Toman en cuenta consolas, barras de sonido y otros equipos electrónicos?',

    answer:
      'Sí. Podemos diseñar espacios específicos para consolas, decodificadores, routers, barras de sonido y otros equipos siempre que sean considerados durante el diseño y la cotización. Si es necesario, también pueden contemplarse espacios de ventilación.',
  },

  {
    question:
      '¿Puedo ver un diseño antes de fabricar el centro de entretenimiento?',

    answer:
      'Podemos preparar un render ilustrativo según el proyecto. Suele incluirse en el precio final. Si tu solicitud requiere trabajo adicional, revisamos el costo contigo antes de prepararlo.',
  },

  {
    question: '¿Pueden retirar un centro de TV existente y remodelar el área?',

    answer:
      'Sí. Podemos desmontar mobiliario existente y realizar trabajos adicionales para renovar el espacio, incluyendo panelados, pequeñas adecuaciones, electricidad u otros elementos previamente acordados en el alcance del proyecto.',
  },

  {
    question: '¿Cuánto demora la instalación y qué garantía ofrecen?',

    answer:
      'La instalación de un centro de entretenimiento residencial suele completarse en un día cuando el espacio está preparado y todos los elementos acordados están disponibles. Ofrecemos 3 meses de garantía por defectos relacionados con la instalación. La garantía no cubre daños por mal uso, productos de limpieza inadecuados, sustancias abrasivas u otras causas ajenas a la instalación.',
  },

  {
    question:
      '¿Trabajan centros de entretenimiento para proyectos residenciales y comerciales?',

    answer:
      'Sí. Podemos desarrollar centros de entretenimiento, panelados y mobiliario para residencias, oficinas, salas de reuniones, recepciones y otros proyectos comerciales o empresariales, adaptando el diseño y la planificación al alcance de cada trabajo.',
  },
];

export default function CentrosDeTVPage() {
  /* =================================
     DATOS ESTRUCTURADOS SEO
  ================================= */

  const structuredData = serviceSchema(
    'Centros de Entretenimiento a Medida en Panamá',
    'Diseño y fabricación de centros de entretenimiento y muebles de TV a medida en Panamá. Diseños modernos, funcionales y adaptados a cada espacio.',
    '/centros-de-tv',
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
        title="Centros de entretenimiento a medida en Panamá"
        description="Diseñamos muebles de TV con paneles, iluminación y espacio para tus equipos electrónicos."
        image={cover.image}
        imageAlt={cover.alt}
        whatsappMessage="Hola, quisiera cotizar un centro de entretenimiento a medida."
        projectsHref="#proyectos"
        projectsLabel="Ver proyectos de TV"
      />

      <ServiceProjects
        title="Proyectos de centros de TV"
        projects={tvProjects}
        galleryHref="/galeria?categoria=centros-de-tv"
      />

      {/* =================================
          GUÍA DEL PROYECTO
      ================================= */}

      <ServiceGuide
        category="centros-de-tv"
        title="Planifica tu pared de TV"
        introduction="Además de la diagonal en pulgadas, anota el ancho y alto reales del televisor. Una foto frontal de la pared nos ayuda a ubicar las tomas, las ventanas y los equipos."
        options={guideOptions}
      />

      {/* =================================
          MATERIALES Y ACABADOS
      ================================= */}

      <Materials
        title="Panelados, iluminación y almacenamiento"
        description="Puedes combinar paneles lisos con listones, elegir el tono del módulo bajo y definir dónde quieres luz de acento."
        materials={tvMaterials}
      />

      {/* =================================
          PROCESO
      ================================= */}

      <Process
        image={processPhoto.image}
        imageAlt={processPhoto.alt}
        whatsappMessage="Hola, quisiera cotizar un centro de entretenimiento a medida."
      />

      {/* =================================
          PREGUNTAS FRECUENTES
      ================================= */}

      <ServiceFAQ
        title="Preguntas sobre nuestros centros de entretenimiento"
        description="Algunas respuestas útiles antes de comenzar el diseño de tu mueble de TV a medida."
        faqs={faqs}
      />

      {/* =================================
          COTIZAR
      ================================= */}

      <Cotizar defaultProject="Centro de entretenimiento" />
    </main>
  );
}
