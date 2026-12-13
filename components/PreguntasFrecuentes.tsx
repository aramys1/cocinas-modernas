import ServiceFAQ from './ServiceFAQ';
import JsonLd from './JsonLd';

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
    question: '¿Cuánto tiempo toma un proyecto?',
    answer:
      'La duración depende del tamaño y alcance del proyecto. Cuando el espacio está preparado y todos los elementos acordados están disponibles, normalmente buscamos instalar una cocina residencial, un clóset o un centro de entretenimiento en un día. El diseño, la fabricación y los trabajos adicionales requieren su propia planificación.',
  },
  {
    question: '¿Qué materiales utilizan en sus muebles?',
    answer:
      'Trabajamos principalmente con aglomerado de melamina hidrófugo y diferentes opciones de colores, acabados y herrajes. Para los sobres de cocina se pueden utilizar cuarzo, granito o piedra sinterizada según el proyecto.',
  },
  {
    question: '¿Qué áreas y servicios abarcan?',
    answer:
      'Diseñamos, fabricamos e instalamos cocinas, clósets, centros de entretenimiento y mobiliario residencial, comercial y empresarial a medida. También realizamos remodelaciones residenciales, comerciales e institucionales con los trabajos complementarios acordados para cada proyecto.',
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
    answer:
      'Ofrecemos 3 meses de garantía por defectos relacionados con nuestra instalación. No cubre mal uso, productos de limpieza inadecuados, sustancias abrasivas, otras causas externas ni trabajos realizados por terceros.',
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
