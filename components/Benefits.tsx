import ServiceBenefits from './ServiceBenefits';

const benefits = [
  {
    title: 'Diseño a medida',

    description:
      'Cada mueble se diseña según las dimensiones reales del espacio, el estilo y las necesidades de cada proyecto.',
  },

  {
    title: 'Aprovechamiento del espacio',

    description:
      'Distribuimos módulos, gavetas, repisas y áreas de almacenamiento para utilizar mejor cada rincón.',
  },

  {
    title: 'Materiales y acabados',

    description:
      'Trabajamos diferentes combinaciones de materiales, colores, herrajes e iluminación según el tipo de mueble.',
  },

  {
    title: 'Fabricación e instalación',

    description:
      'Acompañamos el proyecto desde la medición y el diseño hasta la fabricación e instalación final.',
  },
];

export default function Benefits() {
  return (
    <ServiceBenefits
      title="¿Por qué elegir muebles a medida?"
      benefits={benefits}
    />
  );
}
