export const projectCategories = {
  cocinas: 'Cocinas',
  closets: 'Clósets',
  'centros-de-tv': 'Centros de TV',
  remodelaciones: 'Remodelaciones',
} as const;
export type ProjectCategory = keyof typeof projectCategories;

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  alt: string;
  position?: string;
  topics?: string[];
  colors?: string[];
  label?: string;
  views?: { image: string; alt: string; label?: string; video?: string }[];
  description?: string;
  location?: string;
  detailHref?: string;
  simulatorHref?: string;
  finishIds?: string[];
  lightTone?: 'calida' | 'fria';
  handles?: 'con' | 'sin';
  duration?: string;
  projectType?: string;
  featured?: boolean;
  serviceFeatured?: boolean;
  published?: boolean;
  // Preserve an existing alternate home image without creating a second project.
  homeImage?: string;
  homeAlt?: string;
};

// Existing portfolio images are preserved. Add only verified project details.
export const projects: Project[] = [
  {
    id: 'cocina-gris-torre-lateral',
    handles: 'con',
    lightTone: 'calida',
    topics: ['En L'],
    colors: ['Gris'],
    position: '92% 50%',
    title: 'Cocina gris con torre lateral',
    label: 'Después',
    category: 'cocinas',
    image: '/proyectos/cocina-gris-torre-lateral.webp',
    alt: 'Cocina gris con sobre claro, fregador central y gabinete alto a la derecha',
    description: 'Los gabinetes superiores de tono cálido contrastan con los frentes grises. El sobre continúa bajo la ventana lateral.',
    featured: true,
    serviceFeatured: true,
    views: [
      {
        image: '/proyectos/cocina-gris-detalle-fregador.webp',
        label: 'Fregador',
        alt: 'Detalle del fregador junto a las gavetas grises'
      },
      {
        image: '/proyectos/cocina-antes-instalacion.webp',
        label: 'Antes',
        alt: 'Cocina antes de instalar los gabinetes, con ventana lateral y soportes a la vista'
      },
      {
        label: 'Render',
        image: '/proyectos/cocina-gris-render.webp',
        alt: 'Render de la cocina en L con gabinetes en tono madera, sobre blanco y torre lateral'
      },
      {
        label: 'Desde la entrada',
        image: '/proyectos/cocina-gris-entrada.webp',
        alt: 'Vista desde la entrada de la cocina instalada con iluminación bajo los gabinetes'
      }
    ]
  },
  {
    id: 'closet-gris-gavetas-interiores',
    topics: ['Abatibles', 'Con gavetas'],
    colors: ['Gris'],
    position: '50% 76%',
    title: 'Clóset gris con gavetas interiores',
    category: 'closets',
    image: '/proyectos/closet-gris-gavetas-interiores.webp',
    alt: 'Clóset gris abierto con repisas y cuatro gavetas centrales',
    description: 'Al cerrar las puertas, las repisas y gavetas quedan ocultas tras un frente continuo.',
    featured: true,
    serviceFeatured: true,
    views: [
      {
        image: '/proyectos/closet-gris-puertas-cerradas.webp',
        alt: 'Frente liso del clóset gris con todas las puertas cerradas'
      }
    ]
  },
  {
    id: 'centro-tv-repisas-doradas-chimenea',
    handles: 'sin',
    lightTone: 'calida',
    topics: ['Con chimenea', 'Con listones', 'Con iluminación'],
    featured: true,
    title: 'Centro de TV con repisas iluminadas',
    category: 'centros-de-tv',
    image: '/proyectos/centro-tv-repisas-doradas-chimenea.webp',
    alt: 'Pantalla entre dos columnas de repisas iluminadas sobre una chimenea',
    description: 'La base clara une las dos estanterías y enmarca la chimenea bajo la pantalla.'
  },
  {
    id: 'centro-tv-listones-chimenea',
    handles: 'sin',
    lightTone: 'fria',
    topics: ['Con chimenea', 'Con listones'],
    colors: ['Madera'],
    title: 'Panel de TV con chimenea',
    category: 'centros-de-tv',
    image: '/proyectos/centro-tv-listones-chimenea.webp',
    alt: 'Televisor sobre listones verticales y mueble bajo con chimenea encendida',
    description: 'Los listones se prolongan más allá de la pantalla y el módulo bajo recorre el panel.',
    position: '32% 50%',
    serviceFeatured: true
  },
  {
    id: 'bano-doble-lavamanos-flotante',
    handles: 'sin',
    topics: ['Baños'],
    colors: ['Beige'],
    position: '50% 55%',
    title: 'Mueble flotante para dos',
    category: 'remodelaciones',
    image: '/proyectos/bano-doble-lavamanos-flotante.webp',
    alt: 'Dos lavamanos blancos con grifos negros sobre un mueble suspendido',
    description: 'Una repisa abierta separa el sobre de las gavetas que recorren el mueble.',
    featured: true,
    serviceFeatured: true
  },
  {
    id: 'cocina-isla-ventana-gabinetes-veteados',
    handles: 'sin',
    lightTone: 'calida',
    topics: ['Con isla', 'En L'],
    colors: ['Madera'],
    title: 'Cocina con isla junto a la ventana',
    category: 'cocinas',
    image: '/proyectos/cocina-isla-ventana-gabinetes-veteados.webp',
    alt: 'Cocina en L con isla clara, gabinetes superiores veteados y fregador negro bajo la ventana',
    description: 'La luz bajo los gabinetes recorre la esquina. Frente al fregador, la isla amplía la superficie de trabajo.',
    views: [
      {
        image: '/proyectos/cocina-isla-vista-lateral.webp',
        alt: 'Vista lateral de la isla y del fregador con grifo negro'
      }
    ]
  },
  {
    id: 'closet-pared-completa-veta-vertical',
    handles: 'con',
    topics: ['Abatibles'],
    colors: ['Madera'],
    title: 'Clóset de pared a pared',
    category: 'closets',
    image: '/proyectos/closet-pared-completa-veta-vertical.webp',
    alt: 'Clóset de puertas altas con veta vertical y tiradores metálicos',
    description: 'Las puertas cubren el ancho del espacio entre dos columnas blancas.'
  },
  {
    id: 'salon-sillones-pedicura',
    lightTone: 'fria',
    topics: ['Comercial'],
    colors: ['Blanco'],
    title: 'Salón de manicura y pedicura',
    category: 'remodelaciones',
    image: '/proyectos/salon-manicura-mesas-blancas.webp',
    alt: 'Mesas blancas de manicura con sillas verdes frente al exhibidor de esmaltes',
    description: 'Las mesas de manicura se distribuyen frente al exhibidor de esmaltes. Al fondo, una fila de sillones ocupa la zona de pedicura.',
    views: [
      {
        image: '/proyectos/salon-sillones-pedicura.webp',
        alt: 'Sillones negros de pedicura junto a un exhibidor blanco de esmaltes'
      },
      {
        image: '/proyectos/exhibidor-esmaltes-gavetas.webp',
        alt: 'Exhibidor de esmaltes con tres secciones, gavetas y lavamanos lateral'
      }
    ]
  },
  {
    id: 'closet-veteado-estantes-centrales',
    handles: 'con',
    topics: ['Abatibles', 'Con gavetas'],
    colors: ['Madera'],
    title: 'Clóset con estantes centrales',
    category: 'closets',
    image: '/proyectos/closet-veteado-estantes-centrales.webp',
    alt: 'Clóset de veta vertical con tres espacios abiertos sobre las gavetas',
    description: 'Las puertas altas a ambos lados dejan libre el centro para organizar objetos de uso diario.'
  },
  {
    id: 'cocina-blanca-sobre-moteado',
    handles: 'con',
    topics: ['En U'],
    colors: ['Blanco'],
    title: 'Cocina blanca en U',
    category: 'cocinas',
    image: '/proyectos/cocina-blanca-sobre-moteado.webp',
    alt: 'Gabinetes blancos y sobre gris moteado alrededor de un fregador doble',
    description: 'Las gavetas ocupan un lateral y el fregador queda bajo la ventana, entre dos superficies de trabajo.'
  },
  {
    id: 'bano-gavetas-espejo-circular',
    handles: 'sin',
    topics: ['Baños'],
    colors: ['Gris'],
    title: 'Lavamanos con espejo retroiluminado',
    category: 'remodelaciones',
    image: '/proyectos/bano-gavetas-espejo-circular.webp',
    alt: 'Lavamanos redondo sobre un mueble gris de gavetas junto a un espejo con luz perimetral',
    description: 'El sobre cuadrado deja espacio a los lados del lavamanos y contrasta con las líneas curvas del espejo.',
    position: '50% 65%'
  },
  {
    id: 'vestidor-iluminado-con-bandejas',
    topics: ['Vestidores', 'Con gavetas'],
    colors: ['Madera'],
    position: '50% 62%',
    title: 'Vestidor con bandejas',
    category: 'closets',
    image: '/proyectos/vestidor-iluminado-con-bandejas.webp',
    alt: 'Vestidor en esquina con barras, repisas y bandejas bajo una luz integrada',
    description: 'Un módulo iluminado reúne las bandejas junto a las barras para colgar ropa.'
  },
  {
    id: 'mueble-tv-listones-asimetricos',
    topics: ['Con listones', 'Con iluminación'],
    colors: ['Madera'],
    title: 'Listones en dos alturas',
    category: 'centros-de-tv',
    image: '/proyectos/mueble-tv-listones-asimetricos.webp',
    alt: 'Mueble oscuro bajo el televisor con nicho iluminado y listones laterales',
    description: 'Los listones de distintas alturas enmarcan el panel claro y el nicho central.'
  },
  {
    id: 'bano-doble-gavetas-tiradores-negros',
    handles: 'con',
    topics: ['Baños'],
    colors: ['Beige'],
    position: '50% 55%',
    title: 'Baño con espejo de pared a pared',
    category: 'remodelaciones',
    image: '/proyectos/bano-doble-gavetas-tiradores-negros.webp',
    alt: 'Mueble de baño con dos lavamanos cuadrados, espejo ancho y tiradores negros',
    description: 'Dos grupos de gavetas flanquean las puertas centrales bajo el sobre claro.'
  },
  {
    id: 'cocina-gris-gavetas-veteadas',
    handles: 'sin',
    topics: ['En L'],
    colors: ['Gris'],
    title: 'Cocina en esquina con gavetas',
    category: 'cocinas',
    image: '/proyectos/cocina-gris-gavetas-veteadas.webp',
    alt: 'Gavetas de veta gris junto a la estufa en una cocina en L',
    description: 'El tramo de sobre iluminado conecta la estufa con la columna del microondas.',
    serviceFeatured: true,
    views: [
      {
        image: '/proyectos/cocina-gris-columna-microondas.webp',
        alt: 'Vista de la columna con microondas junto a la refrigeradora'
      }
    ]
  },
  {
    id: 'closet-claro-tiradores-oscuros',
    handles: 'con',
    topics: ['Abatibles', 'Con gavetas'],
    colors: ['Madera'],
    position: '50% 62%',
    title: 'Clóset con puertas superiores',
    category: 'closets',
    image: '/proyectos/closet-claro-tiradores-oscuros.webp',
    alt: 'Clóset de acabado claro con tiradores oscuros y dos columnas de gavetas',
    description: 'Las puertas superiores aprovechan el espacio sobre los dos módulos de gavetas.',
    serviceFeatured: true
  },
  {
    id: 'panel-tv-negro-listones-claros',
    topics: ['Con listones', 'Con iluminación'],
    colors: ['Madera', 'Oscuro'],
    title: 'Panel negro entre listones',
    category: 'centros-de-tv',
    image: '/proyectos/panel-tv-negro-listones-claros.webp',
    alt: 'Pantalla sobre panel negro con vetas claras y listones a ambos lados',
    description: 'Un mueble bajo de frentes lisos se extiende de lado a lado bajo el panel.',
    serviceFeatured: true
  },
  {
    id: 'terraza-mueble-lineal-fregador',
    handles: 'con',
    topics: ['Terrazas'],
    colors: ['Beige'],
    title: 'Mueble lineal de terraza',
    category: 'remodelaciones',
    image: '/proyectos/terraza-mueble-lineal-fregador.webp',
    alt: 'Gabinetes bajos y fregador bajo la abertura de una terraza cubierta',
    description: 'El sobre continuo aprovecha el largo de la terraza y deja libre la vista al exterior.',
    serviceFeatured: true
  },
  {
    id: 'cocina-barra-lamparas-colgantes',
    lightTone: 'calida',
    topics: ['Con barra'],
    colors: ['Beige'],
    title: 'Barra con luces colgantes',
    category: 'cocinas',
    image: '/proyectos/cocina-barra-lamparas-colgantes.webp',
    alt: 'Barra blanca bajo tres lámparas colgantes frente a la cocina',
    description: 'La barra delimita la cocina y deja un espacio abierto hacia el comedor.'
  },
  {
    id: 'closet-marron-repisas-laterales',
    handles: 'con',
    topics: ['Abatibles', 'Con gavetas'],
    colors: ['Madera'],
    title: 'Clóset con módulo lateral',
    category: 'closets',
    image: '/proyectos/closet-marron-repisas-laterales.webp',
    alt: 'Clóset marrón con puertas superiores y repisas sobre cuatro gavetas laterales',
    description: 'Una columna abierta permite acceder a las repisas sin abrir las puertas altas.'
  },
  {
    id: 'cocina-fregador-persiana',
    handles: 'sin',
    lightTone: 'calida',
    topics: ['En L'],
    colors: ['Beige'],
    title: 'Fregador bajo la persiana',
    label: 'Después',
    views: [
      {
        label: 'Montaje',
        image: '/proyectos/fregador-persiana-montaje.webp',
        alt: 'Gabinetes superiores aún sin puertas a ambos lados de la ventana durante el montaje'
      },
      {
        label: 'Video',
        video: '/proyectos/fregador-persiana.mp4',
        image: '/proyectos/cocina-fregador-persiana.webp',
        alt: 'Recorrido por la cocina terminada desde la torre y el horno hasta el fregador bajo la ventana y las gavetas'
      }
    ],
    category: 'cocinas',
    image: '/proyectos/cocina-fregador-persiana.webp',
    alt: 'Fregador negro frente a una persiana de franjas, junto a gavetas de frente liso',
    description: 'El sobre claro se prolonga desde la ventana hasta el módulo con iluminación inferior.'
  },
  {
    id: 'cocina-lineal-sobre-gris',
    title: 'Cocina lineal con sobre gris',
    category: 'cocinas',
    topics: ['Lineales'],
    colors: ['Gris'],
    label: 'En instalación',
    image: '/proyectos/cocina-lineal-sobre-gris.webp',
    alt: 'Cocina en instalación con puertas claras, sobre gris y enfriador bajo el módulo izquierdo',
    description: 'El espacio para la refrigeradora separa el módulo de bebidas de la zona de cocción. La foto muestra los muebles instalados antes de terminar la pared.'
  },
  {
    id: 'oficina-panel-mesa-reuniones',
    topics: ['Oficinas', 'Comercial'],
    colors: ['Oscuro'],
    title: 'Mobiliario de oficina en tonos oscuros',
    category: 'remodelaciones',
    image: '/proyectos/oficina-panel-mesa-reuniones.webp',
    alt: 'Mesa de reuniones con sillas negras frente a una pantalla sobre un panel oscuro',
    description: 'El acabado oscuro de la mesa se repite en el panel que enmarca la pantalla.',
    views: [
      {
        image: '/proyectos/escritorio-oscuro-gaveteras.webp',
        alt: 'Vista interior del escritorio en L con gavetas en los dos extremos',
      },
      {
        image: '/proyectos/escritorio-oscuro-en-l.webp',
        alt: 'Escritorio en L con dos sillas de visita frente al tramo largo'
      }
    ]
  },
  {
    id: 'closet-blanco-repisas-laterales',
    topics: ['Corredizos'],
    colors: ['Blanco'],
    title: 'Clóset blanco con estante lateral',
    category: 'closets',
    image: '/proyectos/closet-blanco-repisas-laterales.webp',
    alt: 'Clóset blanco de puertas corredizas con estantes abiertos en un extremo',
    description: 'Las repisas exteriores quedan accesibles con las puertas cerradas.'
  },
  {
    id: 'bano-compacto-gabinete-superior',
    topics: ['Baños'],
    colors: ['Madera'],
    position: '50% 62%',
    title: 'Baño con gabinete superior',
    category: 'remodelaciones',
    image: '/proyectos/bano-compacto-gabinete-superior.webp',
    alt: 'Lavamanos blanco sobre base clara junto a un gabinete de pared abierto',
    description: 'El gabinete superior añade repisas sobre el inodoro y junto al espejo.',
    views: [
      {
        image: '/proyectos/lavamanos-blanco-sobre-negro.webp',
        alt: 'Detalle del lavamanos blanco y el grifo negro sobre el mueble claro'
      }
    ]
  },
  {
    id: 'cocina-clara-campana-curva',
    handles: 'con',
    colors: ['Blanco'],
    title: 'Cocina con campana curva',
    category: 'cocinas',
    image: '/proyectos/cocina-clara-campana-curva.webp',
    alt: 'Estufa negra bajo una campana curva entre gabinetes claros',
    description: 'El sobre rodea la zona de cocción y deja espacio de trabajo a ambos lados.',
    published: true
  },
  {
    id: 'cocina-horno-empotrado-vetas',
    handles: 'con',
    topics: ['Compactas'],
    colors: ['Madera'],
    title: 'Cocina con horno empotrado',
    category: 'cocinas',
    image: '/proyectos/cocina-horno-empotrado-vetas.webp',
    alt: 'Horno bajo una estufa negra entre gabinetes de acabado veteado',
    description: 'Una fila de gabinetes altos deja un espacio abierto sobre la estufa.'
  },
  {
    id: 'vestidor-claro-gavetas-esquina',
    topics: ['Vestidores', 'Con gavetas'],
    colors: ['Madera'],
    position: '50% 62%',
    title: 'Vestidor en esquina',
    category: 'closets',
    image: '/proyectos/vestidor-claro-gavetas-esquina.webp',
    alt: 'Vestidor claro con dos módulos de gavetas y barras para ropa',
    description: 'Las repisas se distribuyen a ambos lados de la zona para prendas largas.'
  },
  {
    id: 'bano-mueble-suspendido-espejo-redondo',
    topics: ['Baños'],
    colors: ['Madera'],
    position: '50% 62%',
    title: 'Baño con luz bajo el mueble',
    category: 'remodelaciones',
    image: '/proyectos/bano-mueble-suspendido-espejo-redondo.webp',
    alt: 'Mueble suspendido de tono madera junto a la ducha y un espejo circular',
    description: 'La luz bajo el lavamanos destaca el espacio libre hasta el piso.',
    views: [
      {
        image: '/proyectos/bano-espejo-redondo-lavamanos.webp',
        alt: 'Vista frontal del espejo circular con luz integrada y lavamanos redondo',
      },
    ]
  },
  {
    id: 'cocina-lineal-fregador-negro',
    handles: 'con',
    topics: ['Lineales'],
    colors: ['Madera'],
    title: 'Frente de cocina con fregador negro',
    category: 'cocinas',
    image: '/proyectos/cocina-lineal-fregador-negro.webp',
    alt: 'Gabinetes de tono madera con tiradores largos y fregador negro',
    description: 'La zona de lavado comparte un frente con las gavetas y el espacio de preparación.'
  },
  {
    id: 'closet-corredizo-blanco-casilleros',
    handles: 'con',
    topics: ['Corredizos', 'Con gavetas'],
    colors: ['Blanco'],
    title: 'Clóset con casilleros interiores',
    category: 'closets',
    image: '/proyectos/closet-corredizo-blanco-casilleros.webp',
    alt: 'Puerta corrediza blanca junto a una columna de casilleros y cinco gavetas',
    description: 'Los pequeños compartimentos separan los accesorios encima de las gavetas.'
  },
  {
    id: 'cocina-pasaplatos-gabinetes-vidriados',
    handles: 'sin',
    lightTone: 'calida',
    topics: ['Con barra'],
    colors: ['Beige'],
    title: 'Cocina con pasaplatos',
    category: 'cocinas',
    image: '/proyectos/cocina-pasaplatos-gabinetes-vidriados.webp',
    alt: 'Frente de cocina con gavetas bajo una abertura amplia y gabinetes superiores de puertas translúcidas',
    description: 'El sobre continuo conecta la zona de cocción con el pasaplatos.'
  },
  {
    id: 'cocina-lineal-horno-fregador',
    topics: ['Lineales', 'Compactas'],
    colors: ['Madera'],
    title: 'Cocina compacta en un solo frente',
    category: 'cocinas',
    image: '/proyectos/cocina-lineal-horno-fregador.webp',
    alt: 'Fregador, gavetas y horno en línea bajo gabinetes altos de tono claro',
    description: 'Un tramo de sobre entre el fregador y la estufa sirve de superficie de preparación.'
  },
  {
    id: 'closet-corredizo-interior-blanco',
    topics: ['Corredizos', 'Con gavetas'],
    colors: ['Madera'],
    title: 'Clóset corredizo en dos tonos',
    category: 'closets',
    image: '/proyectos/closet-corredizo-interior-blanco.webp',
    alt: 'Puerta corrediza veteada junto a un interior blanco con barra y gavetas',
    description: 'La puerta se desliza para dar acceso al módulo de gavetas sin ocupar espacio frente al clóset.'
  },
  {
    id: 'pared-blanca-molduras',
    topics: ['Interiores'],
    colors: ['Blanco'],
    title: 'Pared con molduras',
    category: 'remodelaciones',
    image: '/proyectos/pared-blanca-molduras.webp',
    alt: 'Molduras rectangulares blancas en dos filas a lo largo de una pared',
    description: 'Los marcos de dos alturas dividen el paño de pared en secciones verticales.'
  },
  {
    id: 'recepcion-blanca-esquina',
    topics: ['Oficinas', 'Comercial'],
    colors: ['Blanco'],
    title: 'Recepción en esquina',
    category: 'remodelaciones',
    image: '/proyectos/recepcion-blanca-esquina.webp',
    alt: 'Mostrador blanco con frente elevado y superficie de trabajo en L',
    description: 'El mostrador continúa en un módulo bajo con puertas junto a la pared lateral.'
  },
  {
    id: 'muro-escalada-revestimiento-claro',
    topics: ['Interiores'],
    title: 'Espacio de escalada',
    category: 'remodelaciones',
    image: '/proyectos/muro-escalada-revestimiento-claro.webp',
    alt: 'Muro gris con agarres de colores junto a una pared de acabado claro',
    description: 'El muro de escalada ocupa un lateral del espacio junto al piso verde.',
    views: [
      {
        image: '/proyectos/muro-escalada-vista-frontal.webp',
        alt: 'Vista de frente de los agarres de colores y las barras del muro de escalada'
      }
    ]
  },
  {
    id: 'tv-blanco-suspendido-repisas',
    topics: ['Suspendidos'],
    colors: ['Blanco'],
    title: 'Mueble de TV suspendido',
    category: 'centros-de-tv',
    image: '/proyectos/tv-blanco-suspendido-repisas.webp',
    alt: 'Mueble blanco suspendido bajo la pantalla con dos repisas a distinta altura',
    description: 'El módulo bajo de puertas lisas deja el piso libre y las repisas se extienden a ambos lados de la pantalla.'
  },
  {
    id: 'cocina-gris-horno-casilleros',
    handles: 'sin',
    colors: ['Gris'],
    title: 'Columna de horno y casilleros',
    category: 'cocinas',
    image: '/proyectos/cocina-gris-horno-casilleros.webp',
    alt: 'Horno empotrado en una columna gris junto a casilleros verticales y un sobre negro',
    description: 'La columna del horno marca el extremo de la cocina. Los casilleros aprovechan la esquina sobre el área de trabajo.'
  },
  {
    id: 'oficina-estaciones-divisiones',
    topics: ['Oficinas', 'Comercial'],
    colors: ['Madera'],
    title: 'Estaciones de trabajo con divisiones',
    category: 'remodelaciones',
    image: '/proyectos/oficina-estaciones-divisiones.webp',
    alt: 'Escritorios con separadores claros y gabinetes de veta horizontal sobre las pantallas',
    description: 'Las divisiones separan los puestos y dejan libre la superficie de cada escritorio.'
  },
  {
    id: 'closet-corredizo-zapateras',
    topics: ['Corredizos', 'Zapateras'],
    colors: ['Blanco'],
    title: 'Clóset con zapateras extraíbles',
    category: 'closets',
    image: '/proyectos/closet-corredizo-zapateras.webp',
    alt: 'Clóset blanco con una puerta corrediza abierta y tres bandejas para zapatos',
    description: 'Las bandejas salen por debajo de las repisas y dejan a la vista los zapatos de cada nivel.'
  },
  {
    id: 'cocina-veteada-estufa-negra',
    handles: 'sin',
    topics: ['En U'],
    colors: ['Madera', 'Oscuro'],
    title: 'Cocina con gabinetes de veta oscura',
    category: 'cocinas',
    image: '/proyectos/cocina-veteada-estufa-negra.webp',
    alt: 'Estufa negra con campana bajo gabinetes veteados junto a un sobre gris',
    description: 'El sobre continúa a ambos lados de la estufa y gira hacia el fregador.',
    views: [
      {
        image: '/proyectos/cocina-microondas-divisiones.webp',
        alt: 'Detalle del microondas con cuatro divisiones abiertas sobre el equipo'
      }
    ]
  },
  {
    id: 'tv-blanco-repisas-oscuras',
    topics: ['Suspendidos'],
    colors: ['Blanco'],
    title: 'Mueble de TV en blanco y negro',
    category: 'centros-de-tv',
    image: '/proyectos/tv-blanco-repisas-oscuras.webp',
    alt: 'Pantalla entre repisas oscuras con gabinetes blancos arriba y un módulo bajo con gavetas',
    description: 'Los espacios abiertos bajo la pantalla dejan sitio para los equipos entre dos módulos cerrados.'
  },
  {
    id: 'cocina-blanca-gabinetes-refrigeradora',
    topics: ['En L'],
    colors: ['Blanco'],
    title: 'Gabinetes sobre la refrigeradora',
    category: 'cocinas',
    image: '/proyectos/cocina-blanca-gabinetes-refrigeradora.webp',
    alt: 'Cocina blanca en L con lámparas colgantes y gabinetes sobre la refrigeradora',
    description: 'La fila de puertas altas continúa sobre la refrigeradora y deja un estante abierto en el extremo.'
  },
  {
    id: 'cocina-compacta-columna-repisas',
    topics: ['Lineales', 'Compactas'],
    colors: ['Madera', 'Beige'],
    title: 'Cocina con repisas junto al microondas',
    category: 'cocinas',
    image: '/proyectos/cocina-compacta-columna-repisas.webp',
    alt: 'Gabinetes claros con una columna de repisas junto al microondas y gavetas bajo el sobre',
    description: 'Las repisas estrechas ocupan el espacio entre la refrigeradora y el microondas. El fregador doble queda a la derecha.'
  },
  {
    id: 'cocina-gris',
    handles: 'sin',
    lightTone: 'calida',
    topics: ['Con isla', 'Con barra'],
    colors: ['Gris'],
    title: 'Cocina gris',
    category: 'cocinas',
    image: '/cocina-gris.png',
    alt: 'Cocina gris con gabinetes y almacenamiento a medida',
    description:
      'Los gabinetes grises enmarcan la zona de cocción. El sobre oscuro se extiende hasta la barra con el fregador.',
    published: true,
  },
  {
    id: 'cocina-moderna',
    handles: 'con',
    topics: ['Lineales'],
    colors: ['Madera'],
    title: 'Cocina moderna',
    category: 'cocinas',
    image: '/process.png',
    alt: 'Diseño de cocina moderna con muebles de acabado madera',
    description:
      'Los gabinetes en acabado madera combinan puertas altas y gavetas bajo el fregador. La iluminación recorre la zona de trabajo.',
    published: true,
  },
  {
    id: 'closet-a-medida',
    handles: 'con',
    topics: ['Abatibles', 'Con gavetas'],
    colors: ['Blanco'],
    title: 'Clóset a medida',
    category: 'closets',
    image: '/closet.png',
    alt: 'Clóset blanco con distribución de almacenamiento a medida',
    description:
      'Las puertas blancas de altura completa comparten el frente con una columna de repisas abiertas y cuatro gavetas.',
    published: true,
  },
  {
    id: 'centro-entretenimiento',
    handles: 'sin',
    lightTone: 'calida',
    topics: ['Con iluminación'],
    colors: ['Gris'],
    title: 'Centro de entretenimiento moderno',
    category: 'centros-de-tv',
    image: '/centro-entretenimiento-gris.png',
    label: 'Instalación',
    views: [{
      label: 'Render',
      image: '/proyectos/centro-tv-gris-render.webp',
      alt: 'Render del mueble gris de TV con nichos iluminados sobre la pantalla y a su izquierda'
    }],
    alt: 'Centro de entretenimiento con mueble de TV y panelado gris',
    description:
      'Las repisas iluminadas rodean la pantalla. Un módulo bajo con gavetas ocupa el ancho del panel gris.',
    published: true,
  },
  {
    id: 'closet-moderno',
    handles: 'con',
    topics: ['Abatibles', 'Con gavetas'],
    colors: ['Madera'],
    title: 'Clóset moderno',
    category: 'closets',
    image: '/galeria-closet.png',
    alt: 'Clóset de acabado madera clara con distribución personalizada',
    description:
      'El frente en madera clara combina puertas altas con un módulo lateral de repisas y gavetas.',
    published: true,
  },

];

export const publishedProjects = projects.filter(
  (project) => project.published !== false,
);
export function projectPhoto(id: string) {
  const photo = publishedProjects.find(project => project.id === id);
  if (!photo) throw new Error(`Proyecto no publicado: ${id}`);
  return photo;
}

export const featuredProjects = publishedProjects.filter(
  (project) => project.featured,
);
// Keep the curated order on each service page and in its image sitemap.
const serviceSelections: Partial<Record<ProjectCategory, string[]>> = {
  cocinas: ['cocina-gris', 'cocina-isla-ventana-gabinetes-veteados'],
  'centros-de-tv': ['centro-entretenimiento', 'tv-blanco-repisas-oscuras'],
};
export const serviceProjects = (category: ProjectCategory) =>
  serviceSelections[category]?.map(projectPhoto) ?? publishedProjects.filter(
    (project) => project.category === category && project.serviceFeatured,
  );

export function parseCategory(value: string | null): ProjectCategory | 'todos' {
  if (!value) return 'todos';
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-');
  return Object.hasOwn(projectCategories, normalized)
    ? (normalized as ProjectCategory)
    : 'todos';
}
