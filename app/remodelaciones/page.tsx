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

const cover = projectPhoto('salon-sillones-pedicura');
const processPhoto = projectPhoto('bano-doble-gavetas-tiradores-negros');

export const metadata = pageMetadata(
  'Remodelación de interiores en Panamá',
  'Remodelamos viviendas y locales en Panamá. Coordinamos muebles a medida, desmontaje, plomería, electricidad, pintura y revestimientos.',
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

    image: '/acabados/panel-negro.webp',

    alt: 'Panelados y revestimientos para remodelaciones de interiores en Panamá',
  },

  {
    title: 'Iluminación LED',

    description:
      'Integramos iluminación decorativa y funcional para resaltar muebles, paneles y áreas específicas.',

    image: '/acabados/detalle-led-repisas.webp',

    alt: 'Iluminación LED integrada en remodelación de interiores',
  },

  {
    title: 'Mobiliario y herrajes',

    description:
      'Fabricamos muebles a medida con herrajes y accesorios adecuados para cada área del proyecto.',

    image: '/acabados/puertas-vidrio.webp',

    alt: 'Puertas de vidrio con marco oscuro sobre el pasaplatos',
  },

  {
    title: 'Soluciones funcionales',

    description:
      'Diseñamos almacenamiento, módulos y distribución para aprovechar mejor cada espacio renovado.',

    image: '/acabados/gavetas-bano.webp',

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
      'Sí. Nos especializamos en muebles a medida y también podemos encargarnos de desmontajes, albañilería, plomería, electricidad, gypsum, pintura y revestimientos. Durante la visita acordamos qué trabajos incluir en tu proyecto.',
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

    answer: `El plazo depende del tamaño del espacio y los trabajos que acordemos. Preparamos el calendario contigo antes de comenzar. ${installationWarranty}`,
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
    'Remodelación de interiores en Panamá',
    'Remodelamos viviendas y locales en Panamá. Coordinamos muebles a medida, desmontaje, plomería, electricidad, pintura y revestimientos.',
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
        title="Remodelación de interiores en Panamá"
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
