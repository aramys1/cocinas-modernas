export type Finish = {
  id: string;
  name: string;
  group: 'Tableros' | 'Colores de tableros' | 'Sobres' | 'Herrajes' | 'Iluminación';
  text: string;
  image?: string;
  color?: string;
};

export const finishes: Finish[] = [
  { id: 'melamina', group: 'Tableros', name: 'Melamina hidrófuga', image: '/acabados/aglomerado-hidrofugo.webp',
    text: 'Usamos principalmente aglomerado hidrófugo revestido de melamina para puertas, gavetas e interiores.' },
  { id: 'blanco', group: 'Colores de tableros', name: 'Blanco', color: '#fafafa',
    text: 'Un fondo claro para destacar la iluminación y los accesorios.' },
  { id: 'gris-suave', group: 'Colores de tableros', name: 'Gris suave', color: '#bdbebb',
    text: 'Combina con puertas superiores en Garden Oak.' },
  { id: 'taupe', group: 'Colores de tableros', name: 'Taupe', color: '#a79989',
    text: 'Tono cálido entre gris y beige para combinar con madera.' },
  { id: 'cenizo', group: 'Colores de tableros', name: 'Cenizo', color: '#898988',
    text: 'Gris medio para muebles bajos con un sobre blanco.' },
  { id: 'grafito', group: 'Colores de tableros', name: 'Gris grafito', color: '#474745',
    text: 'Gris oscuro para combinar con cuarzo negro o un sobre claro.' },
  { id: 'garden-oak', group: 'Colores de tableros', name: 'Garden Oak', image: '/muestras/garden-oak.webp',
    text: 'Veta cálida para contrastar con frentes lisos en taupe.' },
  { id: 'olmo-alaska', group: 'Colores de tableros', name: 'Olmo Alaska', image: '/muestras/olmo-alaska.webp',
    text: 'Madera clara de veta discreta que combina con cuarzo gris.' },
  { id: 'olmo-gris', group: 'Colores de tableros', name: 'Olmo gris', image: '/muestras/olmo-gris.webp',
    text: 'Veta en tonos grises para paneles y muebles de TV.' },
  { id: 'chiavenna-nogal', group: 'Colores de tableros', name: 'Chiavenna Nogal', image: '/muestras/chiavenna-nogal.webp',
    text: 'Veta de nogal para acompañar un sobre de granito.' },
  { id: 'blanco-calido', group: 'Colores de tableros', name: 'Blanco cálido', color: '#f4f1e8', text: 'Un blanco suave para combinar con madera clara.' },
  { id: 'arena', group: 'Colores de tableros', name: 'Arena', color: '#cfc0ab', text: 'Beige cálido de contraste suave con el blanco.' },
  { id: 'madera-clara', group: 'Colores de tableros', name: 'Madera clara', image: '/muestras/madera-clara.webp', text: 'Veta sutil en tonos rubios.' },
  { id: 'madera-miel', group: 'Colores de tableros', name: 'Madera miel', image: '/muestras/madera-miel.webp', text: 'Tono intermedio con matices dorados.' },
  { id: 'nogal', group: 'Colores de tableros', name: 'Tono nogal', image: '/muestras/nogal.webp', text: 'Marrón profundo con veta marcada.' },
  { id: 'cuarzo', group: 'Sobres', name: 'Cuarzo', image: '/acabados/cuarzo.webp',
    text: 'Si buscas un tono uniforme, compara muestras de grano fino junto al color de tus puertas.' },
  { id: 'granito', group: 'Sobres', name: 'Granito', image: '/muestras/granito.webp',
    text: 'Cada losa de piedra natural tiene variaciones. Elige la pieza y revisa dónde quedarán sus uniones.' },
  { id: 'sinterizada', group: 'Sobres', name: 'Piedra sinterizada', image: '/muestras/sinterizada.webp',
    text: 'Para prolongar las vetas del sobre hacia la pared, revisamos el formato, los cortes y los cantos expuestos.' },
  { id: 'cuarzo-blanco', group: 'Sobres', name: 'Cuarzo blanco', image: '/muestras/cuarzo.webp',
    text: 'El acabado brillante combina con puertas en gris suave y la veta de Garden Oak.' },
  { id: 'cuarzo-gris', group: 'Sobres', name: 'Cuarzo gris', image: '/muestras/cuarzo-gris.webp',
    text: 'Contrasta con las puertas claras en Olmo Alaska.' },
  { id: 'cuarzo-negro', group: 'Sobres', name: 'Cuarzo negro', image: '/muestras/cuarzo-negro.webp',
    text: 'Un sobre oscuro para mantener la continuidad con frentes en gris grafito.' },
  { id: 'blum', group: 'Herrajes', name: 'Herrajes Blum', image: '/acabados/gavetas-veteadas.webp',
    text: 'Podemos cotizar rieles ocultos, bisagras y brazos de apertura según el peso y tamaño de cada frente.' },
  { id: 'led', group: 'Iluminación', name: 'Iluminación integrada', image: '/acabados/detalle-led-repisas.webp',
    text: 'Planificamos los puntos de luz para el sobre de trabajo, las repisas o el interior del clóset.' },
];
