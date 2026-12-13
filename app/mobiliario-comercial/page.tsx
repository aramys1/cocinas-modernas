import FurnitureService, { furnitureMetadata, type FurnitureServiceData } from '@/components/FurnitureService';
import { projectPhoto } from '@/data/projects';

const salon = projectPhoto('salon-sillones-pedicura');

const service = {
  path: '/mobiliario-comercial',
  title: 'Mobiliario comercial a medida en Panamá',
  description: 'Fabricamos e instalamos mostradores, exhibidores y estaciones de atención para locales comerciales. Adaptamos cada pieza al recorrido de clientes y personal.',
  cover: salon.views?.find(view => view.image.endsWith('/exhibidor-esmaltes-gavetas.webp')) ?? salon,
  topic: 'Comercial',
  projectsTitle: 'Proyectos comerciales',
  planningTitle: 'Del mostrador a la zona de trabajo',
  planning: 'Antes de distribuir los muebles, recorremos el local contigo. Nos interesa saber dónde recibes a los clientes, qué productos necesitan ver y cómo repones el inventario.',
  benefits: [
    {
      title: 'Recepción y cobro',
      description: 'Definimos el espacio para atender, cobrar y guardar suministros. Un frente elevado puede separar los equipos del área donde el cliente apoya sus pertenencias.',
    },
    {
      title: 'Productos a la vista',
      description: 'Tomamos como referencia el tamaño de los artículos para distribuir las repisas. Las gavetas inferiores pueden alojar existencias cerca del punto de exhibición.',
    },
    {
      title: 'Puestos de atención',
      description: 'Revisamos qué herramientas necesita cada persona y cuánto espacio ocupa al trabajar. Así podemos ubicar mesas, módulos auxiliares y zonas de paso.',
    },
  ],
  faqTitle: 'Antes de equipar tu local',
  faqs: [
    {
      question: '¿Pueden trabajar por etapas si el negocio sigue abierto?',
      answer: 'Podemos acordar horarios y dividir la instalación por zonas. Primero revisamos los accesos, las tareas previstas y las áreas que necesitan quedar libres durante cada etapa.',
    },
    {
      question: '¿También se encargan de la remodelación del local?',
      answer: 'Sí. Tenemos más de 20 años de experiencia en remodelaciones. Nuestro equipo trabaja en sitio con maquinaria especializada. Definimos contigo qué desmontajes, instalaciones y acabados incluir en la cotización.',
    },
    {
      question: '¿Qué datos sirven para preparar una propuesta?',
      answer: 'Cuéntanos a qué se dedica tu negocio, cuántos puestos necesitas y qué equipos o productos debe alojar cada mueble. Si tienes un plano o medidas aproximadas, puedes compartirlos por WhatsApp.',
    },
  ],
  related: [
    { href: '/muebles-de-oficina', label: 'Muebles de oficina' },
    { href: '/remodelaciones', label: 'Remodelaciones comerciales' },
    { href: '/nosotros', label: 'Conoce a nuestro equipo' },
  ],
  whatsapp: 'Hola, quisiera cotizar mobiliario a medida para mi negocio.',
  defaultProject: 'Mobiliario comercial o empresarial',
} satisfies FurnitureServiceData;

export const metadata = furnitureMetadata(service);

export default function CommercialPage() {
  return <FurnitureService service={service} />;
}
