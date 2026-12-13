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

const cover = projectPhoto('closet-marron-repisas-laterales');
const secondCover = projectPhoto('vestidor-iluminado-con-bandejas');
const processPhoto = projectPhoto('closet-veteado-estantes-centrales');

export const metadata = pageMetadata(
  'Clósets a Medida en Panamá',
  'Diseño, fabricación e instalación de clósets a medida en Panamá. Creamos soluciones modernas y funcionales para aprovechar mejor cada espacio.',
  '/closets',
  cover.image,
  cover.alt,
);

/* =================================
   PROYECTOS
================================= */

const closetProjects = serviceProjects('closets');

/* =================================
   GUÍA DEL PROYECTO
================================= */

const guideOptions: GuideOption[] = [
  {
    title: 'Puertas corredizas o abatibles',
    description:
      'Las corredizas se desplazan sobre el mismo frente, una ventaja si la cama queda cerca. Las abatibles permiten abrir varios módulos al mismo tiempo cuando hay suficiente espacio delante.',
    links: [
      { topic: 'Corredizos', label: 'Puertas corredizas' },
      { topic: 'Abatibles', label: 'Puertas abatibles' },
    ],
  },
  {
    title: 'Gavetas, barras y zapateras',
    description:
      'Separa lo que guardas doblado de las prendas largas. Podemos reservar altura para vestidos, ubicar las gavetas a tu alcance y colocar bandejas para zapatos en la parte baja.',
    links: [
      { topic: 'Con gavetas', label: 'Clósets con gavetas' },
      { topic: 'Zapateras', label: 'Zapateras extraíbles' },
    ],
  },
  {
    title: 'Vestidor abierto',
    description:
      'En un vestidor podemos combinar dos paredes y dejar las prendas de uso diario a la vista. Para decidir dónde van las barras, toma en cuenta la entrada de luz, las esquinas y el espacio para cambiarte.',
    links: [
      { topic: 'Vestidores', label: 'Ver vestidores' },
    ],
  },
];

/* =================================
   MATERIALES Y ACABADOS
================================= */

const closetMaterials: MaterialItem[] = [
  {
    title: 'Tableros y acabados',

    description:
      'Puedes elegir tonos lisos o vetas del catálogo de melaminas de IMECA para combinar las puertas con el dormitorio.',

    image: '/aglomerado-hidrofugo.png',

    alt: 'Tableros para fabricación de clósets a medida en Panamá',
  },

  {
    title: 'Herrajes y correderas',

    description:
      'Para puertas abatibles y gavetas podemos cotizar bisagras y rieles ocultos Blum.',

    image: '/herraje.png',

    alt: 'Herrajes y correderas para clósets fabricados a medida',
  },

  {
    title: 'Iluminación LED',

    description:
      'Podemos integrar iluminación para mejorar la visibilidad interior y aportar un acabado moderno.',

    image: '/luces-led.png',

    alt: 'Iluminación LED integrada en clóset moderno a medida',
  },

  {
    title: 'Distribución interior',

    description:
      'Repisas, gavetas y espacios para colgar diseñados según tus necesidades de almacenamiento.',

    image: '/espacios-funcionales.png',

    alt: 'Distribución interior personalizada de clóset a medida',
  },
];

/* =================================
   PREGUNTAS FRECUENTES
================================= */

const faqs: FAQItem[] = [
  {
    question: '¿Qué tipos de clósets fabrican?',

    answer:
      'Fabricamos clósets empotrados, abiertos, walk-in closets, vestidores y otras soluciones de almacenamiento a medida. Podemos proponer un diseño desde cero o trabajar a partir de una idea o referencia del cliente, siempre considerando las posibilidades reales del espacio.',
  },

  {
    question: '¿Puedo decidir completamente la distribución interior?',

    answer:
      'Sí. La distribución puede personalizarse con gavetas, repisas, áreas para colgar ropa, zapateras, maleteros y otros espacios según tus necesidades. También podemos proponer ajustes que ayuden a aprovechar mejor el clóset o a optimizar el costo del proyecto.',
  },

  {
    question: '¿Qué tipos de puertas, colores y acabados puedo elegir?',

    answer:
      'Podemos trabajar puertas corredizas o abatibles, además de diferentes colores, texturas, tiradores, herrajes y acabados. El cliente puede personalizar estos elementos de acuerdo con el estilo que desea y las condiciones del espacio.',
  },

  {
    question: '¿Pueden integrar iluminación LED en el clóset?',

    answer:
      'Sí. Podemos incorporar iluminación LED en diferentes áreas del clóset según el diseño y las preferencias del cliente, integrándola desde la planificación del proyecto.',
  },

  {
    question:
      '¿Pueden fabricar clósets en espacios pequeños, irregulares o hasta el techo?',

    answer:
      'Sí. Nuestro equipo suele trabajar en el lugar de instalación para ajustar el mueble a las paredes, columnas y desniveles reales. Durante la visita de medición revisamos si conviene llevar las puertas hasta el techo.',
  },

  {
    question: '¿Puedo ver un diseño o render antes de fabricar el clóset?',

    answer:
      'Según el proyecto, podemos preparar un render ilustrativo. Suele estar incluido en el precio final, aunque las solicitudes adicionales pueden cambiar el costo. Acordamos el alcance contigo antes de prepararlo.',
  },

  {
    question: '¿Pueden retirar un clóset existente e instalar el nuevo?',

    answer:
      'Sí. Si el espacio ya tiene un clóset, podemos contemplar su desmontaje y reemplazo como parte del proyecto. También podemos coordinar otros trabajos necesarios si se desea realizar una remodelación más completa del área.',
  },

  {
    question: '¿Cuánto demora la instalación y qué garantía ofrecen?',

    answer:
      'La instalación de un clóset residencial suele completarse en un día cuando el espacio está preparado y el proyecto se mantiene según lo acordado. Ofrecemos 3 meses de garantía por defectos relacionados con la instalación. La garantía no cubre daños ocasionados por mal uso, productos de limpieza inadecuados, sustancias abrasivas u otras causas ajenas a la instalación.',
  },

  {
    question:
      '¿Trabajan clósets para proyectos residenciales y comerciales de mayor escala?',

    answer:
      'Sí. Además de clósets para residencias individuales, podemos fabricar e instalar mobiliario para proyectos de mayor volumen, incluyendo desarrollos residenciales, comerciales y empresariales, adaptando el diseño y la planificación a las necesidades de cada proyecto.',
  },
];

export default function ClosetsPage() {
  /* =================================
     DATOS ESTRUCTURADOS SEO
  ================================= */

  const structuredData = serviceSchema(
    'Clósets a Medida en Panamá',
    'Diseño, fabricación e instalación de clósets a medida en Panamá. Creamos soluciones modernas y funcionales para aprovechar mejor cada espacio.',
    '/closets',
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
        title="Clósets a medida en Panamá"
        description="Combinamos barras, repisas y gavetas según la ropa que guardas y el espacio de tu habitación."
        image={cover.image}
        imageAlt={cover.alt}
        companion={secondCover}
        whatsappMessage="Hola, quisiera cotizar un clóset a medida."
        projectsHref="#proyectos"
        projectsLabel="Ver proyectos de clósets"
      />

      <ServiceProjects
        title="Proyectos de clósets"
        projects={closetProjects}
        galleryHref="/galeria?categoria=closets"
      />

      {/* =================================
          GUÍA DEL PROYECTO
      ================================= */}

      <ServiceGuide
        category="closets"
        title="¿Cómo organizar tu clóset?"
        introduction="Mide el ancho, el alto y la profundidad del espacio. Incluye la distancia hasta la cama u otros muebles para saber cuánto espacio queda para abrir las puertas y las gavetas."
        options={guideOptions}
      />

      {/* =================================
          MATERIALES Y ACABADOS
      ================================= */}

      <Materials
        title="Detalles que completan tu clóset"
        description="Combinamos materiales, herrajes, iluminación y una distribución interior adaptada a tus necesidades de almacenamiento."
        materials={closetMaterials}
      />

      {/* =================================
          PROCESO
      ================================= */}

      <Process
        image={processPhoto.image}
        imageAlt={processPhoto.alt}
        whatsappMessage="Hola, quisiera cotizar un clóset a medida."
      />

      {/* =================================
          PREGUNTAS FRECUENTES
      ================================= */}

      <ServiceFAQ
        title="Preguntas sobre nuestros clósets"
        description="Conoce más sobre el diseño, personalización, fabricación e instalación de nuestros clósets y soluciones de almacenamiento a medida."
        faqs={faqs}
      />

      {/* =================================
          COTIZACIÓN
      ================================= */}

      <Cotizar defaultProject="Clóset residencial" />
    </main>
  );
}
