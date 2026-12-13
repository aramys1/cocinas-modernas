import FurnitureService, { furnitureMetadata, type FurnitureServiceData } from '@/components/FurnitureService';
import { projectPhoto } from '@/data/projects';

const service = {
  path: '/muebles-de-oficina',
  title: 'Muebles de oficina a medida en Panamá',
  description: 'Diseñamos y fabricamos escritorios, estaciones de trabajo, recepciones y mesas de reuniones para oficinas privadas y espacios compartidos.',
  cover: projectPhoto('oficina-panel-mesa-reuniones'),
  companion: projectPhoto('oficina-estaciones-divisiones'),
  topic: 'Oficinas',
  projectsTitle: 'Proyectos de oficinas',
  planningTitle: 'Un puesto para cada forma de trabajar',
  planning: 'Partimos de la cantidad de personas y del equipo que usa cada una. Nuestro equipo mide el espacio en sitio y revisa la ubicación de tomas, ventanas y accesos.',
  benefits: [
    {
      title: 'Escritorios y puestos compartidos',
      description: 'Revisamos cuánto espacio requieren las pantallas, documentos y equipos. Podemos incorporar divisiones entre puestos y aprovechar la pared con gabinetes superiores.',
    },
    {
      title: 'Recepciones y atención al público',
      description: 'El mostrador puede combinar una superficie para recibir documentos con un área de trabajo interior y almacenamiento para expedientes.',
    },
    {
      title: 'Salas de reuniones',
      description: 'La cantidad de sillas y la posición de la pantalla orientan la forma de la mesa. Revisamos también el espacio para retirarse del puesto y circular alrededor.',
    },
  ],
  faqTitle: 'Preguntas sobre mobiliario de oficina',
  faqs: [
    {
      question: '¿Atienden proyectos institucionales?',
      answer: 'Sí. Trabajamos con empresas, firmas profesionales, hospitales, clínicas y organismos públicos. Para planificar la instalación revisamos con la persona responsable los horarios de acceso y los requisitos de cada sede.',
    },
    {
      question: '¿Pueden adaptar los muebles a los equipos que ya tenemos?',
      answer: 'Sí. Comparte las medidas de monitores, impresoras y otros equipos que quieras conservar. Revisamos dónde apoyarlos y por dónde deben pasar los cables.',
    },
    {
      question: '¿Cómo coordinan la instalación en una oficina ocupada?',
      answer: 'Con nuestro equipo propio organizamos el trabajo en sitio según las áreas disponibles. Podemos programar la instalación por grupos de puestos y acordar con tu empresa cuándo liberar cada zona.',
    },
  ],
  related: [
    { href: '/mobiliario-comercial', label: 'Mobiliario comercial' },
    { href: '/remodelaciones', label: 'Remodelaciones de oficinas' },
    { href: '/materiales', label: 'Materiales y acabados' },
  ],
  whatsapp: 'Hola, quisiera cotizar muebles de oficina a medida.',
  defaultProject: 'Panelados, oficinas o áreas corporativas',
} satisfies FurnitureServiceData;

export const metadata = furnitureMetadata(service);

export default function OfficePage() {
  return <FurnitureService service={service} />;
}
