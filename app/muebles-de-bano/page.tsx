import FurnitureService, { furnitureMetadata, type FurnitureServiceData } from '@/components/FurnitureService';
import { projectPhoto } from '@/data/projects';

const service = {
  path: '/muebles-de-bano',
  title: 'Muebles de baño a medida en Panamá',
  description: 'Diseñamos e instalamos muebles para uno o dos lavamanos, con gavetas, repisas y gabinetes adaptados a las conexiones de tu baño.',
  cover: projectPhoto('bano-doble-lavamanos-flotante'),
  companion: projectPhoto('bano-gavetas-espejo-circular'),
  topic: 'Baños',
  projectsTitle: 'Proyectos de baños',
  planningTitle: 'Cómo aprovechar el espacio bajo el lavamanos',
  planning: 'La ubicación del desagüe y el recorrido de la puerta determinan cuánto espacio queda para abrir una gaveta. Nuestro equipo toma las medidas en sitio antes de definir la distribución.',
  benefits: [
    {
      title: 'Espacio para dos personas',
      description: 'Si comparten el baño, podemos repartir las gavetas a ambos lados del mueble y reservar la zona central para artículos de uso común.',
    },
    {
      title: 'Almacenamiento en un baño pequeño',
      description: 'Cuando hay poco fondo junto a la puerta, una repisa lateral o un gabinete de pared permite guardar artículos de aseo sin estrechar el paso.',
    },
    {
      title: 'Acceso a las conexiones',
      description: 'Ubicamos las divisiones interiores alrededor de las llaves de paso y el desagüe para que puedas acceder a ellos cuando necesites hacer mantenimiento.',
    },
  ],
  faqTitle: 'Preguntas sobre muebles de baño',
  faqs: [
    {
      question: '¿Puedo conservar mi lavamanos actual?',
      answer: 'Revisamos su forma, el apoyo que necesita y la posición de las conexiones. Con esos datos podemos evaluar si se integra en el nuevo mueble.',
    },
    {
      question: '¿Cómo sé si puedo instalar un mueble suspendido?',
      answer: 'Necesitamos comprobar el tipo de pared y el peso del conjunto, incluido el sobre. Si la pared requiere refuerzo, revisamos contigo esa opción y la de un mueble apoyado en el piso.',
    },
    {
      question: '¿Qué información necesitan para cotizar?',
      answer: 'Indícanos el ancho disponible, cuántos lavamanos quieres y qué necesitas guardar. Una foto donde se vean las conexiones y la puerta ayuda a entender el espacio.',
    },
  ],
  related: [
    { href: '/remodelaciones', label: 'Remodelaciones de interiores' },
    { href: '/materiales', label: 'Materiales y acabados' },
    { href: '/closets', label: 'Clósets a medida' },
  ],
  whatsapp: 'Hola, quisiera cotizar un mueble de baño a medida.',
  defaultProject: 'Mueble de baño',
} satisfies FurnitureServiceData;

export const metadata = furnitureMetadata(service);

export default function BathroomPage() {
  return <FurnitureService service={service} />;
}
