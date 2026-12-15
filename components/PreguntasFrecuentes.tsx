import ServiceFAQ from './ServiceFAQ';
import JsonLd from './JsonLd';
import { installationWarranty } from '@/data/faq';

const faqs = [
  {
    question: '¿Qué necesitan para preparar una cotización?',
    answer: 'Para empezar, cuéntanos dónde está el proyecto y qué necesitas. Una foto y medidas aproximadas nos ayudan a orientarte. Para calcular el precio revisamos el espacio en una visita, tomamos medidas y acordamos contigo el diseño y los acabados.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer: 'Aceptamos efectivo, Yappy y transferencia bancaria.',
  },
  {
    question: '¿Cuánto tarda la instalación de los muebles?',
    answer:
      'La instalación de una cocina, un clóset o un mueble de TV suele tomar un día si el espacio está listo y ya están en el lugar los materiales y los electrodomésticos necesarios. El plazo depende del tamaño y los trabajos adicionales. El diseño y la fabricación se programan por separado.',
  },
  {
    question: '¿Qué materiales utilizan en sus muebles?',
    answer:
      'Trabajamos principalmente con aglomerado de melamina hidrófugo y diferentes opciones de colores, acabados y herrajes. Para los sobres de cocina se pueden utilizar cuarzo, granito o piedra sinterizada según el proyecto.',
  },
  {
    question: '¿Pueden retirar los muebles anteriores y remodelar el espacio?',
    answer:
      'Sí. Podemos desmontar y retirar los muebles anteriores. Durante la visita definimos contigo si conviene incluir plomería, electricidad, gypsum, pintura o revestimientos en la cotización.',
  },
  {
    question: '¿Trabajan con diseños o renders previos?',
    answer:
      'Sí. Cuando corresponde, podemos preparar diseños o renders para visualizar la propuesta antes de fabricar. Normalmente se incluyen en el precio final, aunque las solicitudes especiales pueden tener un costo adicional. Son ilustrativos y pertenecen a Cocinas Modernas, salvo acuerdo distinto con el cliente. En las cocinas, el cliente debe aprobar el diseño antes de iniciar la fabricación.',
  },
  {
    question: '¿En qué zonas trabajan?',
    answer:
      'Estamos en Panamá Oeste y brindamos servicio en todo Panamá. Evaluamos las condiciones y el alcance de cada proyecto durante la cotización.',
  },
  {
    question: '¿Ofrecen garantía?',
    answer: installationWarranty,
  },
];

export default function PreguntasFrecuentes() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        }}
      />
      <ServiceFAQ title="Preguntas frecuentes" faqs={faqs} />
    </>
  );
}
