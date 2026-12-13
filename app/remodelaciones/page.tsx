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

const cover = projectPhoto('salon-sillones-pedicura');
const processPhoto = projectPhoto('bano-doble-gavetas-tiradores-negros');

export const metadata = pageMetadata(
  'Remodelaciones Residenciales y Comerciales en Panamá',
  'Remodelaciones residenciales y comerciales en Panamá. Coordinamos mobiliario a medida, albañilería, plomería, electricidad y acabados para transformar cada espacio.',
  '/remodelaciones',
  cover.image,
  cover.alt,
);

/* =================================
   PROYECTOS
================================= */

const remodelingProjects = serviceProjects('remodelaciones');

/* =================================
   GUÍA DEL PROYECTO
================================= */

const guideOptions: GuideOption[] = [
  {
    title: 'Residencias y apartamentos',
    description:
      'En baños y terrazas, la posición de las tuberías influye en el diseño de los muebles. Muéstranos el espacio actual y cuéntanos si quieres conservar las instalaciones o cambiar la distribución.',
    links: [
      { href: '/muebles-de-bano', label: 'Muebles de baño' },
      { topic: 'Terrazas', label: 'Ver terrazas' },
    ],
  },
  {
    title: 'Locales y espacios de atención',
    description:
      'En salones de belleza, clínicas y consultorios odontológicos planificamos las áreas de recepción, atención y almacenamiento según el recorrido del personal y los clientes.',
    links: [
      { href: '/mobiliario-comercial', label: 'Mobiliario comercial' },
      { topic: 'Comercial', label: 'Ver proyectos comerciales' },
    ],
  },
  {
    title: 'Oficinas e instituciones',
    description:
      'Hemos trabajado con firmas de abogados, edificios empresariales, hospitales y entidades públicas. Definimos la cantidad de puestos, las áreas compartidas y las etapas de trabajo según los horarios del lugar.',
    links: [
      { href: '/muebles-de-oficina', label: 'Muebles de oficina' },
      { topic: 'Oficinas', label: 'Ver oficinas' },
    ],
  },
];

/* =================================
   MATERIALES Y SOLUCIONES
================================= */

const remodelingMaterials: MaterialItem[] = [
  {
    title: 'Panelados y revestimientos',

    description:
      'Soluciones decorativas para renovar paredes, integrar mobiliario y darle una nueva apariencia al espacio.',

    image: '/aglomerado-hidrofugo.png',

    alt: 'Panelados y revestimientos para remodelaciones de interiores en Panamá',
  },

  {
    title: 'Iluminación LED',

    description:
      'Integramos iluminación decorativa y funcional para resaltar muebles, paneles y áreas específicas.',

    image: '/luces-led.png',

    alt: 'Iluminación LED integrada en remodelación de interiores',
  },

  {
    title: 'Mobiliario y herrajes',

    description:
      'Fabricamos muebles a medida con herrajes y accesorios adecuados para cada área del proyecto.',

    image: '/herraje.png',

    alt: 'Herrajes y mobiliario a medida para remodelaciones',
  },

  {
    title: 'Soluciones funcionales',

    description:
      'Diseñamos almacenamiento, módulos y distribución para aprovechar mejor cada espacio renovado.',

    image: '/espacios-funcionales.png',

    alt: 'Soluciones funcionales y almacenamiento en remodelación de interiores',
  },
];

/* =================================
   PREGUNTAS FRECUENTES
================================= */

const faqs: FAQItem[] = [
  {
    question: '¿Qué tipo de espacios pueden remodelar?',

    answer:
      'Remodelamos espacios residenciales, comerciales e institucionales. Para definir el precio nos reunimos contigo y medimos el lugar. La cotización considera los trabajos necesarios, los materiales y los acabados que elijas.',
  },

  {
    question:
      '¿Pueden encargarse de una remodelación completa de principio a fin?',

    answer:
      'Sí. Podemos coordinar y ejecutar los diferentes trabajos necesarios para facilitar el proceso al cliente, incluyendo desmontajes, mobiliario a medida, albañilería, plomería, electricidad, acabados y otros trabajos previamente acordados. Nuestro objetivo es entregar el espacio terminado y listo para usar.',
  },

  {
    question: '¿Necesito contratar otros profesionales por separado?',

    answer:
      'No necesariamente. Podemos gestionar gran parte de los trabajos requeridos dentro de una remodelación. El cliente también puede contratar servicios externos si lo prefiere, pero no podemos ofrecer garantía sobre trabajos realizados por terceros.',
  },

  {
    question:
      '¿Pueden retirar muebles o elementos existentes antes de remodelar?',

    answer:
      'Sí. Podemos contemplar el desmontaje y retiro de muebles, panelados, revestimientos y otros elementos existentes como parte del alcance de la remodelación.',
  },

  {
    question: '¿Puedo elegir los materiales, colores y acabados?',

    answer:
      'Sí. El cliente puede elegir los materiales, colores, texturas y acabados del proyecto. Puede adquirirlos directamente o, si lo prefiere, podemos gestionar las compras con nuestros proveedores para facilitar el proceso y trabajar con materiales adecuados para cada aplicación.',
  },

  {
    question: '¿Pueden preparar un diseño o render antes de comenzar?',

    answer:
      'Podemos preparar un render ilustrativo según el alcance del proyecto. Suele estar incluido en el precio final, pero las solicitudes adicionales pueden tener un costo. El render pertenece a Cocinas Modernas salvo acuerdo previo contigo.',
  },

  {
    question:
      '¿Qué ocurre si quiero hacer cambios después de iniciar la remodelación?',

    answer:
      'Los cambios pueden evaluarse durante el proyecto, pero cualquier modificación solicitada después de haber acordado el alcance puede requerir ajustes en materiales, tiempo y mano de obra. Cuando sea necesario, se replanteará el costo antes de continuar.',
  },

  {
    question:
      '¿Qué pasa si durante la remodelación aparecen problemas que no se veían inicialmente?',

    answer:
      'Buscamos solucionar los imprevistos siempre que sea razonablemente posible. Si encontramos daños o condiciones preexistentes que requieren trabajo adicional importante, evaluamos la situación con el cliente. Cuando el problema requiera una especialidad fuera del alcance acordado, puede recomendarse que sea atendido por un profesional especializado.',
  },

  {
    question: '¿Cuánto demora una remodelación y qué garantía ofrecen?',

    answer:
      'El tiempo depende del tamaño, complejidad y alcance de cada proyecto. Antes de comenzar se establece una planificación según los trabajos acordados. Ofrecemos 3 meses de garantía por defectos relacionados con nuestra instalación. La garantía no cubre daños por mal uso, productos de limpieza inadecuados, sustancias abrasivas ni trabajos realizados por terceros.',
  },

  {
    question:
      '¿Trabajan remodelaciones residenciales, comerciales e institucionales?',

    answer:
      'Sí. Podemos atender residencias, negocios, oficinas, edificios, hospitales, entidades públicas, empresas privadas y otros tipos de instalaciones. Cuando el proyecto lo requiere, también podemos organizar los trabajos por etapas o en horarios acordados para reducir las interrupciones del espacio.',
  },
];

export default function RemodelacionesPage() {
  /* =================================
     DATOS ESTRUCTURADOS SEO
  ================================= */

  const structuredData = serviceSchema(
    'Remodelaciones Residenciales y Comerciales en Panamá',
    'Remodelaciones residenciales y comerciales en Panamá. Coordinamos mobiliario a medida, albañilería, plomería, electricidad y acabados para transformar cada espacio.',
    '/remodelaciones',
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
        title="Remodelaciones en Panamá"
        description="Renovamos espacios residenciales, comerciales e institucionales con mobiliario a medida, instalaciones y acabados."
        image={cover.image}
        imageAlt={cover.alt}
        whatsappMessage="Hola, quisiera cotizar una remodelación."
        projectsHref="#proyectos"
        projectsLabel="Ver proyectos de remodelación"
      />

      <ServiceProjects
        title="Remodelación de interiores"
        projects={remodelingProjects}
        galleryHref="/galeria?categoria=remodelaciones"
      />

      {/* =================================
          GUÍA DEL PROYECTO
      ================================= */}

      <ServiceGuide
        category="remodelaciones"
        title="¿Qué espacio vas a renovar?"
        introduction="Llevamos más de 20 años trabajando en remodelaciones. Nuestro personal revisa contigo qué conservar, qué retirar y cómo adaptar el nuevo mobiliario a las condiciones del lugar."
        options={guideOptions}
      />

      {/* =================================
          MATERIALES Y SOLUCIONES
      ================================= */}

      <Materials
        title="Materiales y acabados según cada remodelación"
        description="Coordinamos los acabados de las paredes con el mobiliario. Si el proyecto incluye sobres, puedes elegir cuarzo, granito o piedra sinterizada."
        materials={remodelingMaterials}
      />

      {/* =================================
          PROCESO
      ================================= */}

      <Process
        image={processPhoto.image}
        imageAlt={processPhoto.alt}
        whatsappMessage="Hola, quisiera cotizar una remodelación."
      />

      {/* =================================
          PREGUNTAS FRECUENTES
      ================================= */}

      <ServiceFAQ
        title="Preguntas sobre nuestras remodelaciones"
        description="Conoce más sobre el alcance, planificación, ejecución y garantía de nuestros proyectos de remodelación."
        faqs={faqs}
      />

      {/* =================================
          COTIZAR
      ================================= */}

      <Cotizar defaultProject="Remodelación residencial" />
    </main>
  );
}
